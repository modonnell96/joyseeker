import { db } from "../config/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export const fetchEvents = async () => {
  const events = [];
  const querySnapshot = await getDocs(collection(db, "events"));
  querySnapshot.forEach((doc) => {
    console.log(`${doc.id} => ${doc.data()}`);
    events.push(doc.data());
  });
  return events;
};
