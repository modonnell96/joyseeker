import { StyleSheet } from "react-native";
import colors from "./colors";

const defaultStyles = StyleSheet.create({
  text: {
    color: colors.black,
    ...Platform.select({
      ios: {
        fontSize: 15,
        fontFamily: "Avenir",
      },
      android: {
        fontSize: 15,
        fontFamily: "Roboto",
      },
    }),
  },
  buttonText: {
    color: colors.black,
    ...Platform.select({
      ios: {
        fontSize: 15,
        fontFamily: "Avenir",
        fontWeight: "bold",
      },
      android: {
        fontSize: 15,
        fontFamily: "Roboto",
        fontWeight: "bold",
      },
    }),
  },
  title: {
    color: colors.black,
    ...Platform.select({
      ios: {
        fontSize: 60,
        fontFamily: "Avenir",
        fontWeight: "bold",
      },
      android: {
        fontSize: 60,
        fontFamily: "Roboto",
        fontWeight: "bold",
      },
    }),
  },
  subtitle: {
    color: colors.black,
    ...Platform.select({
      ios: {
        fontSize: 24,
        fontFamily: "Avenir",
        fontWeight: "bold",
      },
      android: {
        fontSize: 24,
        fontFamily: "Roboto",
        fontWeight: "bold",
      },
    }),
  },
});

export default defaultStyles;
