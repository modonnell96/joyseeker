import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import { auth } from "../config/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";

import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import colors from "../config/colors";
import FormInputBar from "../components/FormInputBar";
import ImageScreen from "../components/ImageScreen";
import FormErrorMessage from "../components/FormErrorMessage";
import defaultStyles from "../config/defaultStyles";

function LoginScreen({ navigation }) {
  const [errorMessage, setErrorMessage] = useState("");

  const firebaseLogin = ({ email, password }) => {
    auth;
    console.log(email, password);
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        navigation.navigate("LoggedIn");
      })
      .catch((error) => {
        const errorCode = error.code;
        let errorMessage = error.message;
        // customise error message based on error code
        switch (errorCode) {
          case "auth/user-not-found":
            errorMessage = "Invalid email address or password.";
            break;
          case "auth/wrong-password":
            errorMessage = "Invalid email or password.";
            break;
        }

        // set error message in state to error message returned by firebase
        setErrorMessage(errorMessage);
      });
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .required("Please enter an email address.")
      .email()
      .label("Email address"),
    password: Yup.string()
      .required("Please enter a password.")
      .label("Password"),
  });

  return (
    <ImageScreen style={styles.container}>
      <AppText style={defaultStyles.title}>JoySeeker</AppText>
      <AppText style={defaultStyles.subtitle}>Welcome!</AppText>
      <View style={styles.inputContainer}>
        <Formik
          initialValues={{ email: "", password: "" }}
          onSubmit={firebaseLogin}
          validationSchema={validationSchema}
        >
          {({ handleSubmit }) => (
            <>
              <FormInputBar
                name="email"
                textContentType="emailAddress"
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="Please enter your email address."
                icon="email"
                autoCorrect={false}
              />
              <FormInputBar
                name="password"
                autoCorrect={false}
                textContentType="password"
                secureTextEntry
                autoCapitalize="none"
                placeholder="Please enter your password."
                icon="lock-question"
              />
              <FormErrorMessage error={errorMessage} />

              <AppButton
                buttonStyle={styles.button}
                textStyle={styles.text}
                title="Login"
                onPress={handleSubmit}
                color={colors.white}
              />
              <AppButton
                style={styles.registerButton}
                title="No account? Register here!"
                onPress={() => navigation.navigate("Register")}
              />
            </>
          )}
        </Formik>
      </View>
    </ImageScreen>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  registerButton: {
    width: "100%",
  },
  button: {
    backgroundColor: colors.black,
    flexDirection: "row",
    padding: 10,
    marginVertical: 10,
    height: 40,
    width: "100%",
    borderRadius: 25,
  },
  title: {
    fontSize: 72,
    fontWeight: "bold",
    marginLeft: 10,
    marginTop: 10,
  },
  subTitle: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 5,
  },
  inputContainer: {
    width: "90%",
    marginTop: 20,
    alignItems: "center",
  },
  text: {
    color: colors.white,
  },
});

export default LoginScreen;
