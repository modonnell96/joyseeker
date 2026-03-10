import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// firebase imports
import { auth, db } from "../../config/firebaseConfig";
import { doc, updateDoc, getDoc } from "firebase/firestore";

import colors from "../../config/colors";

function SaveEventAction({ eventid }) {
  const handleSave = async (eventid) => {
    try {
      const uid = auth.currentUser.uid;
      console.log("Current user UID:", uid);
      const userDocRef = doc(db, "users", uid);
      const userDocSnapshot = await getDoc(userDocRef);
      if (userDocSnapshot.exists()) {
        const userDocData = userDocSnapshot.data();
        const savedEvents = userDocData.savedEvents || []; // Get the existing savedEvents or initialize as an empty array if it doesn't exist
        if (!savedEvents.includes(eventid)) {
          await updateDoc(userDocRef, {
            savedEvents: [...savedEvents, eventid],
          });
          console.log("Event ID saved: ", eventid);
        } else {
          console.log("Already saved");
        }
      } else {
        console.log("User document does not exist.");
      }
    } catch (error) {
      console.log("Error saving event ID: ", error.message);
    }
  };

  return (
    <TouchableOpacity
      onPress={() => handleSave(eventid)}
      style={styles.container}
    >
      <MaterialCommunityIcons
        name="heart-multiple"
        size={40}
        color={colors.red}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 70,
    height: 90,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default SaveEventAction;
