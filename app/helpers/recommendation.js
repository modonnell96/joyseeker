import { auth, db } from "../config/firebaseConfig";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";

// jaccard coefficient is defined as the size of the intersection divided by the size of the union
export function calculateJaccardSimilarity(interests1, interests2) {
  // remove duplicate elements in original arrays
  const set1 = new Set(interests1);
  const set2 = new Set(interests2);
  // create a new set containing elements present in both sets
  const intersectionSize = new Set(
    [...set1].filter((interest) => set2.has(interest))
  ).size;
  const unionSize = set1.size + set2.size - intersectionSize;

  // calculate jaccard similarity coefficient by dividing intersection by the union, resulting value will be in the range [0,1]
  return intersectionSize / unionSize;
}

export const calculateSimilarityScores = async (currentUserInterests) => {
  const similarityScores = [];
  try {
    // for each user doc, access interests and calculate jaccard similarity
    const usersSnapshot = await getDocs(collection(db, "users"));
    usersSnapshot.forEach((userDoc) => {
      const usersInterests = userDoc.data().interests;
      const similarity = calculateJaccardSimilarity(
        currentUserInterests,
        usersInterests
      );
      similarityScores.push({ userUid: userDoc.id, similarity });
    });
    similarityScores.sort((a, b) => b.similarity - a.similarity);
    return similarityScores;
  } catch (error) {
    console.log("Error calculating similarity scores:", error);
  }
};

export const getRecommendations = async (similarityScores) => {
  const currUserSaved = [];
  try {
    const currentUid = auth.currentUser.uid;
    const currUserDocRef = doc(db, "users", currentUid);
    const currUserDocSnapshot = await getDoc(currUserDocRef);
    const currUserData = currUserDocSnapshot.data();
    const currUserSaved = currUserData.savedEvents;
  } catch (error) {
    console.log("Error fetching current users saved events: ", error);
  }
  try {
    const similarityCutoff = 0.2;
    const reccomendations = [];
    for (const score of similarityScores) {
      if (score.similarity >= similarityCutoff) {
        const userDocRef = doc(db, "users", score.userUid);
        const userDocSnapshot = await getDoc(userDocRef);
        const userData = userDocSnapshot.data();
        const savedEvents = userDocSnapshot.savedEvents || [];

        // filter out events the current user has already saved
        const filteredEvents = savedEvents.filter(
          (event) => !currUserSaved.includes(event)
        );
        reccomendations.push(...filteredEvents);
      }
    }
    return reccomendations;
  } catch (error) {
    console.log("Error fetching reccomendations: ", error);
    return [];
  }
};
