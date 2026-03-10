import React from "react";
import { View, SafeAreaView, StyleSheet } from "react-native";

function PlainScreen({ children, style }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.contentContainer, style]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PlainScreen;
