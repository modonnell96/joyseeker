import React, { useState, useEffect } from "react";
import {
  ActivityIndicator,
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import * as Location from "expo-location";
import { reverseGeocodeAsync } from "expo-location";
import * as turf from "@turf/turf";
import Modal from "react-native-modal";

import { searchEvents } from "../api";
import Event from "../components/Event";
import { formatDate } from "../helpers/listHelpers";
import colors from "../config/colors";
import SaveEventAction from "../components/actions/SaveEventAction";

import PlainScreen from "../components/PlainScreen";
import AppButton from "../components/AppButton";
import TextInputBar from "../components/TextInputBar";
import { collection, doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import AppText from "../components/AppText";
import defaultStyles from "../config/defaultStyles";

function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [date, setDate] = useState(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const [currentLocation, setCurrentLocation] = useState(null);
  const [isMapVisible, setMapVisibilty] = useState(false);
  const [locationAddress, setLocationAddress] = useState("");

  const [filterByLocation, setFitlerByLocation] = useState(false);
  const [filterByDate, setFilterByDate] = useState(false);

  const [isDistanceModalVisible, setDistanceModalVisibility] = useState(false);
  const [selectedDistance, setSelectedDistance] = useState(30);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (currentLocation) {
      getLocationAddress(currentLocation.latitude, currentLocation.longitude);
    }
  }, [currentLocation]);

  const showDistancePicker = () => {
    setDistanceModalVisibility(true);
  };

  const handleDistanceConfirm = () => {
    setDistanceModalVisibility(false);
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const distanceOptions = [
    { label: "5 km", value: 5 },
    { label: "10 km", value: 10 },
    { label: "20 km", value: 20 },
    { label: "30 km", value: 30 },
    { label: "50 km", value: 50 },
    { label: "100 km", value: 100 },
    { label: "150 km", value: 150 },
  ];

  const handleDateConfirm = (selectedDate) => {
    console.log("A date has been picked: ", date);
    const currentDate = selectedDate;
    setDate(currentDate);
    setFilterByDate(true);
    hideDatePicker();
  };

  const showMap = () => {
    if (isMapVisible) {
      setMapVisibilty(false);
    } else {
      setMapVisibilty(true);
    }
  };

  const handleMapMarkerPress = (event) => {
    const { coordinate } = event.nativeEvent;
    setCurrentLocation(coordinate);
    setFitlerByLocation(true);
  };

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({});
        setCurrentLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    } catch (error) {
      console.log("Error getting current location:", error);
    }
  };

  const getLocationAddress = async (latitude, longitude) => {
    try {
      const address = await reverseGeocodeAsync({ latitude, longitude });
      if (address.length > 0) {
        setLocationAddress(`${address[0].city}`);
      }
    } catch (error) {
      console.log("Error getting location address:", error);
    }
  };

  handleAnytimePress = () => {
    setFilterByDate(false);
    console.log("Anytime selected.");
  };

  handleAnywherePress = () => {
    setFitlerByLocation(false);
    console.log("Anywhere selected.");
  };

  const returnEvents = async () => {
    setIsLoading(true);
    setMapVisibilty(false);
    try {
      const results = await searchEvents(searchQuery);
      console.log(searchQuery);
      console.log("Search results:", results);

      // Filter events by user given date
      let filteredResults = results;
      if (filterByDate && date) {
        filteredResults = results.filter((event) => {
          const eventDate = new Date(event.start_ts);
          eventDate.setHours(0, 0, 0, 0); // Set time values to 0
          date.setHours(0, 0, 0, 0); // Set time values to 0
          return eventDate.getTime() === date.getTime();
        });
        console.log("Filtered by date: ", filteredResults);
      }

      // Filter events by user given location
      if (filterByLocation && currentLocation) {
        const from = turf.point([
          currentLocation.latitude,
          currentLocation.longitude,
        ]);
        filteredResults = filteredResults.filter((event) => {
          const to = turf.point([event.lat, event.lng]);
          const options = { units: "kilometers" };
          const distance = turf.distance(from, to, options);
          return distance <= selectedDistance;
        });
        console.log("Filtered by location: ", filteredResults);
      }

      setFilteredEvents(filteredResults);

      // Create new documents for events that don't already exist
      const eventsCollectionRef = collection(db, "events");
      await Promise.all(
        filteredResults.map(async (event) => {
          const eventDocRef = doc(
            eventsCollectionRef,
            event.event_id.toString()
          );
          const eventDocSnapshot = await getDoc(eventDocRef);
          if (!eventDocSnapshot.exists()) {
            await setDoc(eventDocRef, {
              attendees: [],
              comments: [],
            });
          }
        })
      );

      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <PlainScreen style={styles.container}>
      <View style={styles.searchBarContainer}>
        <TextInputBar
          icon="magnify"
          placeholder="Find your joy..."
          onChangeText={setSearchQuery}
        />
      </View>
      <View style={styles.buttonContainer}>
        <AppButton
          iconSize={30}
          iconName={"calendar-heart"}
          onPress={showDatePicker}
          title={date ? date.toLocaleDateString("en-GB") : "Date"} // Use the selected date as the title
          color={filterByDate ? colors.red : null}
        />
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleDateConfirm}
          onCancel={hideDatePicker}
        />
        <AppButton
          iconSize={30}
          iconName={"calendar-question"}
          onPress={handleAnytimePress}
          title={"Anytime"}
          color={!filterByDate ? colors.red : null}
        />
        <AppButton
          iconSize={30}
          onPress={showMap}
          iconName={"map-marker"}
          title={locationAddress !== "" ? locationAddress : "Location"}
          color={filterByLocation ? colors.red : null}
        />
        <AppButton
          iconSize={30}
          onPress={handleAnywherePress}
          iconName={"map-marker-question-outline"}
          title={"Anywhere"}
          color={!filterByLocation ? colors.red : null}
        />
        <AppButton
          iconSize={30}
          onPress={showDistancePicker}
          iconName={"map-marker-distance"}
          title={"Distance"}
          color={filterByLocation ? colors.red : null}
        />
      </View>

      <Modal
        isVisible={isDistanceModalVisible}
        onBackdropPress={() => setDistanceModalVisibility(false)}
        style={styles.distanceModal}
      >
        <View style={styles.distanceModalContainer}>
          <AppText style={defaultStyles.subtitle}>Distance</AppText>
          <FlatList
            data={distanceOptions}
            keyExtractor={(item) => item.value.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.distanceOptionContainer}
                onPress={() => setSelectedDistance(item.value)}
              >
                <AppText
                  style={
                    item.value === selectedDistance &&
                    styles.selectedDistanceText
                  }
                >
                  {item.label}
                </AppText>
              </TouchableOpacity>
            )}
          />
          <AppButton
            title="Confirm"
            buttonStyle={styles.distanceConfirmButton}
            color={colors.white}
            onPress={handleDistanceConfirm}
          />
        </View>
      </Modal>

      {isMapVisible && (
        <View style={styles.mapContainer}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            initialRegion={{
              latitude: currentLocation ? currentLocation.latitude : 0,
              longitude: currentLocation ? currentLocation.longitude : 0,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            {currentLocation && (
              <Marker
                coordinate={currentLocation}
                draggable={true}
                pinColor="black"
                onDragEnd={handleMapMarkerPress}
              />
            )}
          </MapView>
        </View>
      )}

      <AppButton
        title="Search!"
        buttonStyle={styles.button}
        color={colors.white}
        onPress={returnEvents}
      />
      {/* Conditionally render FlatList based on isMapVisible */}
      {!isMapVisible && (
        <View style={styles.eventListContainer}>
          {isLoading ? (
            <ActivityIndicator size="large" color={colors.red} />
          ) : (
            <FlatList
              data={filteredEvents}
              keyExtractor={(event) => event.event_id.toString()}
              renderItem={({ item }) => (
                <Event
                  name={item.name}
                  imageURL={item.imageUrl}
                  location={item.place_name}
                  startDate={formatDate(item.start_ts)}
                  onPress={() => navigation.navigate("EventDetails", item)}
                  renderRightActions={() => (
                    <SaveEventAction eventid={item.event_id} />
                  )}
                />
              )}
            />
          )}
        </View>
      )}
    </PlainScreen>
  );
}

const styles = StyleSheet.create({
  button: {
    marginVertical: 10,
    backgroundColor: colors.red,
    borderRadius: 25,
  },
  container: {
    flex: 1,
    marginHorizontal: 5,
    marginTop: 5,
    alignContent: "center",
    justifyContent: "center",
  },
  searchBarContainer: {
    width: "100%",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 10,
  },
  eventListContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
    flexGrow: 1, // Make the map container grow to fill the available space
  },
  distanceModal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  distanceModalContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  distanceOptionContainer: {
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.light,
  },
  selectedDistanceText: {
    color: colors.red, // Apply white text color to selected distance
  },
});

export default SearchScreen;
