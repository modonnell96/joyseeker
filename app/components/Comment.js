import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import AttendeeIcon from "./AttendeeIcon";
import AppText from "./AppText";
import { formatDate } from "../helpers/listHelpers";
// firebase imports
import { db } from "../config/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

function Comment({ comment, username, userDocRef, timestamp }) {
  const [profilePicture, setProfilePicture] = useState(null);

  const formattedTimestamp =
    timestamp && timestamp.toDate().toLocaleString("en-GB");

  const getProfilePic = async () => {
    try {
      const userDocSnapshot = await getDoc(userDocRef);
      if (userDocSnapshot.exists()) {
        const userDocData = userDocSnapshot.data();
        const userProfilePic = userDocData.profilePicture;
        setProfilePicture(userProfilePic);
      } else {
        console.log("User document does not exist.");
      }
    } catch (error) {
      console.log("Error retrieving profile picture: ", error.message);
    }
  };

  useEffect(() => {
    getProfilePic(userDocRef);
  }, [userDocRef]);

  return (
    <View style={styles.container}>
      <View style={styles.attendeeContainer}>
        <AttendeeIcon forename={username} profilePicture={profilePicture} />
      </View>
      <View style={styles.textContainer}>
        <AppText style={styles.timestampText}>{formattedTimestamp}</AppText>
        <AppText>{comment}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flex: 1,
    marginBottom: 5,
  },
  attendeeContainer: {
    alignItems: "center",
  },
  textContainer: {
    flexDirection: "column",
    flex: 1,
  },
  timestampText: {
    fontSize: 10,
  },
});

export default Comment;
