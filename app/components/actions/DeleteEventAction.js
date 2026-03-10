import React from "react";
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// firebase imports
import { auth, db } from "../../config/firebaseConfig";
import { doc, updateDoc, getDoc, arrayRemove } from "firebase/firestore";

import colors from "../../config/colors";

function DeleteEventAction({ eventid }) {
  const handleDelete = async (eventid) => {
    try {
      const uid = auth.currentUser.uid;
      console.log("Current user UID:", uid);
      const userDocRef = doc(db, "users", uid);

      const userDocSnapshot = await getDoc(userDocRef);
      if (userDocSnapshot.exists()) {
        const userData = userDocSnapshot.data();
        const savedEvents = userData.savedEvents || [];
        const updatedSavedEvents = savedEvents.filter((id) => id !== eventid);

        await updateDoc(userDocRef, {
          savedEvents: updatedSavedEvents,
        });

        console.log("Event ID deleted: ", eventid);
      } else {
        console.log("User document does not exist.");
      }
    } catch (error) {
      console.log("Error deleting event ID: ", error.message);
    }
  };

  return (
    <TouchableOpacity
      onPress={() => handleDelete(eventid)}
      style={styles.container}
    >
      <MaterialCommunityIcons name="delete" size={40} color={colors.red} />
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

export default DeleteEventAction;
