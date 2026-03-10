import React from "react";
import { StyleSheet, ImageBackground } from "react-native";
import PlainScreen from "./PlainScreen";

// recieves two props; children and style. children allows us to pass child components e.g. View, Text etc.
// style allows us to pass additional styles; resulting style is a combination of that provided here (styles.view) and that which is passed as prop.
function ImageScreen({ children, style }) {
  return (
    <ImageBackground
      imageStyle={{ opacity: 0.3 }}
      style={styles.background}
      source={require("../assets/background.jpg")}
    >
      <PlainScreen style={style}>{children}</PlainScreen>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});

export default ImageScreen;
