import React from "react";
import { TextInput, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../config/colors";
import defaultStyles from "../config/defaultStyles";

function TextInputBar({ icon, ...otherProps }) {
  return (
    <View style={styles.container}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={colors.medium}
          style={styles.icon}
        />
      )}
      <TextInput
        style={[defaultStyles.text, styles.text]}
        placeholderTextColor={colors.medium}
        {...otherProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 30,
    flexDirection: "row",
    width: "100%",
    height: 35,
    padding: 5,
    marginVertical: 5,
    alignItems: "center", // Added to vertically align the icon and text
  },
  icon: {
    marginRight: 10,
  },
  text: {
    marginHorizontal: 5,
  },
});

export default TextInputBar;
