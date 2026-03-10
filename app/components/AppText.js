import React from "react";
import { Text, StyleSheet, Platform } from "react-native";

import defaultStyles from "../config/defaultStyles";

// takes style defined in defaultStyles, and if another is applied resulting text has combination of the two.
// where there is conflict, additional style takes precedence
function AppText({ children, style }) {
  return <Text style={[defaultStyles.text, style]}>{children}</Text>;
}
export default AppText;
