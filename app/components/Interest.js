import React from "react";
import { View, StyleSheet } from "react-native";

import AppText from "./AppText";
import defaultStyles from "../config/defaultStyles";
import AppButton from "./AppButton";
import colors from "../config/colors";

function Interest({ interest, handleDelete }) {
  return (
    <View style={styles.container}>
      <AppText style={[defaultStyles.text, styles.text]}>{interest}</AppText>
      <AppButton
        iconName="close-thick"
        iconSize={15}
        color={colors.red}
        onPress={handleDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 5,
  },
  text: {
    flex: 1,
  },
});

export default Interest;
