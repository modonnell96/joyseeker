import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AppText from "./AppText";
import colors from "../config/colors";
import defaultStyles from "../config/defaultStyles";

// style is array of button style declared here, and style passed; combination of two
// icon is conditional; if given iconName, render icon
function AppButton({
  title,
  onPress,
  iconName,
  buttonStyle,
  textStyle,
  iconSize,
  color,
}) {
  return (
    <TouchableOpacity style={[styles.button, buttonStyle]} onPress={onPress}>
      {iconName && (
        <MaterialCommunityIcons
          name={iconName}
          size={iconSize}
          color={color ? color : colors.black}
        ></MaterialCommunityIcons>
      )}
      {title && (
        <AppText
          style={[defaultStyles.buttonText, textStyle, { color: color }]}
        >
          {title}
        </AppText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
});
export default AppButton;
