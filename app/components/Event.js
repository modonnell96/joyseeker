import React from "react";
import { View, StyleSheet, Image, TouchableHighlight } from "react-native";
import AppText from "./AppText";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import colors from "../config/colors";

function Event({
  name,
  location,
  startDate,
  imageURL,
  onPress,
  renderRightActions,
}) {
  return (
    <Swipeable renderRightActions={renderRightActions}>
      <TouchableHighlight underlayColor={colors.light} onPress={onPress}>
        <View style={styles.container}>
          {imageURL ? (
            <Image style={styles.image} source={{ uri: imageURL }} />
          ) : null}
          <View style={styles.textContainer}>
            <AppText style={styles.title}>{name}</AppText>
            <AppText style={styles.description}>{location}</AppText>
            <AppText style={styles.description}>{startDate}</AppText>
          </View>
          <MaterialCommunityIcons
            color={colors.medium}
            name="chevron-right"
            size={25}
          />
        </View>
      </TouchableHighlight>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center", // Add this line to vertically align the content
    padding: 15,
    marginBottom: 10, // Add margin-bottom to create spacing between events
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "500",
    color: colors.black,
  },
  description: {
    flex: 1, // Add this line to allow the description to take up the remaining space
    color: colors.black,
  },
  image: {
    width: 70,
    height: "100%",
    borderRadius: 20,
    marginRight: 10,
  },
});
export default Event;
