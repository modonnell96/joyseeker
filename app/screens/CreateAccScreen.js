import React from "react";
import { StyleSheet, View } from "react-native";
import * as Yup from "yup";
import YupPassword from "yup-password";
YupPassword(Yup);
import { Formik } from "formik";

// firebase imports
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebaseConfig";
import { collection, doc, setDoc } from "firebase/firestore";

import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import colors from "../config/colors";
import FormInputBar from "../components/FormInputBar";
import ImageScreen from "../components/ImageScreen";

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .required()
    .email("Please enter an email address.")
    .label("Email address"),
  password: Yup.string()
    .required("Please enter a password.")
    .min(8, "Password must be at least 8 characters.")
    .minLowercase(1, "Password must contain at least 1 lowercase letter.")
    .minUppercase(1, "Password must contain at least 1 uppercase letter.")
    .minNumbers(1, "Password must contain at least one numeric character.")
    .minSymbols(1, "Password must contain at least one special character.")
    .label("Password"),
  confirmPassword: Yup.string()
    .required()
    .oneOf([Yup.ref("password"), null], "Passwords must match."),
});

function CreateAccScreen({ navigation }) {
  const firebaseRegistration = async ({ email, password }) => {
    console.log(email, password);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      console.log(user.uid);

      // Create user entry in "users" collection
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, {
        forename: "",
        surname: "",
        interests: [],
        savedEvents: [],
      });

      navigation.navigate("LoggedIn");
    } catch (error) {
      const errorCode = error.code;
      const errorMessage = error.message;
    }
  };

  return (
    <ImageScreen style={styles.container}>
      <AppText style={styles.title}>JoySeeker</AppText>
      <AppText style={styles.subTitle}>Create an account</AppText>
      <View style={styles.inputContainer}>
        <Formik
          initialValues={{ email: "", password: "" }}
          // TO DO
          onSubmit={(values) => firebaseRegistration(values)}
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
                secureTextEntry={true}
                autoCapitalize="none"
                placeholder="Please enter your password."
                icon="lock-question"
              />
              <FormInputBar
                name="confirmPassword"
                autoCorrect={false}
                textContentType="password"
                secureTextEntry={true}
                autoCapitalize="none"
                placeholder="Please confirm your password."
                icon="lock-question"
              />
              <AppButton
                buttonStyle={styles.button}
                title="Register"
                textStyle={styles.buttonText}
                onPress={handleSubmit}
                color={colors.white}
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
  button: {
    backgroundColor: colors.black,
    flexDirection: "row",
    padding: 10,
    marginVertical: 10,
    height: 50,
  },
  title: {
    fontSize: 72,
    fontWeight: "bold",
    marginLeft: 10,
    marginTop: 10,
  },
  subTitle: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 5,
  },
  inputContainer: {
    width: "90%",
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: {
    color: colors.white,
  },
});

export default CreateAccScreen;
