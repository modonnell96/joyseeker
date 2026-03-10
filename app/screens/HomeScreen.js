import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import colors from "../config/colors";
import AppText from "../components/AppText";
import ImageScreen from "../components/ImageScreen";
import defaultStyles from "../config/defaultStyles";

import { auth, db } from "../config/firebaseConfig";
import { doc, onSnapshot } from "firebase/firestore";
import {
  getRecommendations,
  calculateSimilarityScores,
} from "../helpers/recommendation";

function HomeScreen(props) {
  const [currentUserInterests, setCurrentUserInterests] = useState([]);
  const [similarityScores, setSimilarityScores] = useState([]);
  const [reccomendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchCurrentUserInterests = async () => {
      try {
        const uid = auth.currentUser.uid;
        const userDocRef = doc(db, "users", uid);
        onSnapshot(userDocRef, (docSnapshot) => {
          const userData = docSnapshot.data();

          if (userData && userData.interests) {
            const interests = userData.interests;
            setCurrentUserInterests(interests);
          } else {
            setCurrentUserInterests([]);
          }
        });
      } catch (error) {
        console.log("Error fetching user interests:", error);
      }
    };
    fetchCurrentUserInterests();
  }, []);

  useEffect(() => {
    const fetchSimilarityScores = async () => {
      const similarityScores = await calculateSimilarityScores(
        currentUserInterests
      );
      setSimilarityScores(similarityScores);
    };
    fetchSimilarityScores(currentUserInterests);
  }, [currentUserInterests]);

  useEffect(() => {
    console.log(similarityScores);
  }, [similarityScores]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      const recommendations = await getRecommendations(similarityScores);
      setRecommendations(recommendations);
    };
    fetchRecommendations();
  }, [similarityScores]);

  useEffect(() => {
    console.log(reccomendations);
  }, [reccomendations]);

  return (
    <ImageScreen style={styles.container}>
      <AppText style={defaultStyles.title}>JoySeeker</AppText>

      <View style={styles.sectionContainer}>
        <AppText style={defaultStyles.subtitle}>Suggested for you</AppText>
      </View>
    </ImageScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "left",
    marginLeft: 10,
    marginTop: 5,
  },
  sectionContainer: {
    alignItems: "center",
  },
  coloredBox: {
    width: 200,
    height: 150,
    backgroundColor: colors.light,
  },
});

export default HomeScreen;
