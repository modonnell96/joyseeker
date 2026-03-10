import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, db } from "../config/firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import * as ImagePicker from "expo-image-picker";

import PlainScreen from "../components/PlainScreen";
import AppText from "../components/AppText";
import defaultStyles from "../config/defaultStyles";
import TextInputBar from "../components/TextInputBar";
import Interest from "../components/Interest";

import { addInterest } from "../store/user";
import { useDispatch } from "react-redux";

function ProfileScreen(props) {
  const [userDetails, setUserDetails] = useState([]);
  const [userInterests, setUserInterests] = useState([]);
  const [newInterest, setNewInterest] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    const seekPermission = async () => {
      const { granted } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!granted) {
        alert("Permission not granted");
      }
    };

    const fetchUserDetails = async () => {
      try {
        const uid = auth.currentUser.uid;
        const userDocRef = doc(db, "users", uid);
        const userDocSnapshot = await getDoc(userDocRef);
        if (userDocSnapshot.exists()) {
          const userDocData = userDocSnapshot.data();
          setUserDetails(userDocData);
          setUserInterests(userDocData.interests || []); // Set the initial interests state
          console.log(userDetails);
        } else {
          console.log("User document does not exist.");
        }
      } catch (error) {
        console.log("Error fetching user information: ", error.message);
      }
    };
    seekPermission();
    fetchUserDetails();
  }, []);

  const addAnInterest = async () => {
    // dispatch(addInterest({ description: "New interest!" }));

    try {
      // Check if the interest already exists in the user's interests
      if (!userInterests.includes(newInterest)) {
        const uid = auth.currentUser.uid;
        const userDocRef = doc(db, "users", uid);
        await updateDoc(userDocRef, {
          interests: [...userInterests, newInterest],
        });
        setUserInterests([...userInterests, newInterest]);
      } else {
        console.log("Interest already exists.");
      }
    } catch (error) {
      console.log("Error adding interest: ", error.message);
    }
    setNewInterest(""); // Clear the input field after adding the interest
  };

  const deleteInterest = async (interest) => {
    try {
      const uid = auth.currentUser.uid;
      console.log("Current user UID:", uid);
      const userDocRef = doc(db, "users", uid);
      const userDocSnapshot = await getDoc(userDocRef);
      if (userDocSnapshot.exists()) {
        const userData = userDocSnapshot.data();
        const interests = userData.interests || [];
        const updatedInterests = interests.filter(
          (interests) => interests !== interest
        );
        await updateDoc(userDocRef, {
          interests: updatedInterests,
        });
        setUserInterests(updatedInterests);
        console.log("Interest deleted: ", interest);
      } else {
        console.log("User document does not exist.");
      }
    } catch (error) {
      console.log("Error deleting interest: ", error.message);
    }
  };

  const selectImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync();
      // if user does not cancel image selection;
      if (!result.canceled) {
        // uri returned by image picker is a reference to cached image and doesnt hold image data
        await uploadImageToFirebase(result.assets[0].uri);
      }
    } catch (error) {
      console.log("Error reading image: ", error.message);
    }
  };

  const uploadImageToFirebase = async (imgUri) => {
    try {
      const response = await fetch(imgUri);
      const blob = await response.blob();
      const storage = getStorage();
      const storageRef = ref(
        storage,
        "profilePictures/" + auth.currentUser.uid
      );
      const snapshot = await uploadBytes(storageRef, blob);
      const downloadURL = await getDownloadURL(snapshot.ref);
      // update user doc in firestore with the downloadURL
      const userDocRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userDocRef, {
        profilePicture: downloadURL,
      });
      // Update userDetails state with the new profile picture URL
      setUserDetails((prevUserDetails) => ({
        ...prevUserDetails,
        profilePicture: downloadURL,
      }));
      return downloadURL;
    } catch (error) {
      console.log("Error uploading image: ", error.message);
      return null;
    }
  };

  return (
    <PlainScreen style={styles.container}>
      <View style={styles.profileContainer}>
        <View style={styles.imageContainer}>
          <TouchableOpacity onPress={selectImage}>
            {userDetails.profilePicture ? (
              <Image
                style={styles.image}
                source={{ uri: userDetails.profilePicture }}
              />
            ) : (
              <AppText>Upload a profile picture!</AppText>
            )}
          </TouchableOpacity>
        </View>
        <AppText style={defaultStyles.subtitle}>
          {userDetails.forename} {userDetails.surname}
        </AppText>
      </View>
      <View style={styles.interestsContainer}>
        <AppText style={defaultStyles.subtitle}>Interests</AppText>
        <TextInputBar
          placeholder="Add an interest..."
          onChangeText={setNewInterest} // Update the input text state
          onSubmitEditing={addAnInterest} // Add interest on submit
        ></TextInputBar>
        <FlatList
          data={userInterests}
          keyExtractor={(interest) => interest}
          renderItem={({ item }) => (
            <Interest
              interest={item}
              handleDelete={() => deleteInterest(item)}
            />
          )}
        ></FlatList>
      </View>
      <AppText style={defaultStyles.subtitle}>Attending</AppText>
    </PlainScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    padding: 5,
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "normal",
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 115,
    marginRight: 10,
  },
  imageContainer: {
    height: 250,
    justifyContent: "center",
    alignContent: "center",
  },
  interestsContainer: {
    height: 200,
  },
});

export default ProfileScreen;
