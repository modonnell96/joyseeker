import React from "react";
import { View, StyleSheet, Image } from "react-native";
import AppText from "./AppText";
import defaultStyles from "../config/defaultStyles";

function AttendeeIcon({ forename, profilePicture }) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {profilePicture ? (
          <Image style={styles.image} source={{ uri: profilePicture }} />
        ) : null}
      </View>
      <AppText style={styles.forenameText}>{forename}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 60,
    alignItems: "center",
  },
  imageContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "black",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  forenameText: {
    ...defaultStyles.buttonText,
    textAlign: "center",
  },
});

export default AttendeeIcon;
