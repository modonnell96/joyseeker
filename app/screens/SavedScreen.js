import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, FlatList } from "react-native";
import colors from "../config/colors";
import PlainScreen from "../components/PlainScreen";
import DeleteEventAction from "../components/actions/DeleteEventAction";
import Event from "../components/Event";
import { formatDate } from "../helpers/listHelpers";
import { auth, db } from "../config/firebaseConfig";
import { getEvent } from "../api";
import { doc, onSnapshot } from "firebase/firestore";
import defaultStyles from "../config/defaultStyles";

function SavedScreen({ navigation }) {
  const [savedEvents, setSavedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // functions within the useEffect hook are executed whenever the component is mounted
  useEffect(() => {
    const fetchSavedEvents = async () => {
      try {
        const uid = auth.currentUser.uid;
        const userDocRef = doc(db, "users", uid);

        onSnapshot(userDocRef, async (docSnapshot) => {
          const userData = docSnapshot.data();

          if (userData && userData.savedEvents) {
            const eventIds = userData.savedEvents;
            const fetchedEvents = await Promise.all(
              eventIds.map((eventId) => getEvent(eventId))
            );
            setSavedEvents(fetchedEvents);
          } else {
            setSavedEvents([]);
          }

          setIsLoading(false);
        });
      } catch (error) {
        console.log("Error fetching saved events:", error);
        setIsLoading(false);
      }
    };

    fetchSavedEvents();
  }, []);

  return (
    <PlainScreen style={styles.container}>
      <Text style={defaultStyles.title}>MyJoy</Text>
      <View style={styles.headerContainer}>
        <Text style={defaultStyles.subtitle}>Your saved events</Text>
      </View>
      <View style={styles.eventListContainer}>
        {isLoading ? (
          <Text>Loading...</Text>
        ) : (
          <FlatList
            data={savedEvents}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <Event
                name={item.name}
                location={item.place_name}
                imageURL={item.imageUrl}
                startDate={formatDate(item.start_ts)}
                onPress={() => navigation.navigate("SavedEventDetails", item)}
                renderRightActions={() => (
                  <DeleteEventAction eventid={item.event_id} />
                )}
              />
            )}
          />
        )}
      </View>
    </PlainScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 10,
    marginTop: 5,
  },
  title: {
    fontSize: 60,
    fontWeight: "bold",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  eventListContainer: {
    flex: 1,
  },
});

export default SavedScreen;
