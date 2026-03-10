export const handleSave = async (eventid) => {
  try {
    const uid = auth.currentUser.uid;
    console.log("Current user UID:", uid);
    const userDocRef = doc(db, "users", uid);
    const userDocSnapshot = await getDoc(userDocRef);
    if (userDocSnapshot.exists()) {
      const userDocData = userDocSnapshot.data();
      const savedEvents = userDocData.savedEvents || []; // Get the existing savedEvents or initialize as an empty array if it doesn't exist
      await updateDoc(userDocRef, {
        savedEvents: [...savedEvents, eventid],
      });
      console.log("Event ID saved: ", eventid);
    } else {
      console.log("User document does not exist.");
    }
  } catch (error) {
    console.log("Error saving event ID: ", error.message);
  }
};

export const handleDelete = async (eventid) => {
  try {
    const uid = auth.currentUser.uid;
    console.log("Current user UID:", uid);
    const userDocRef = doc(db, "users", uid);

    const userDocSnapshot = await getDoc(userDocRef);
    if (userDocSnapshot.exists()) {
      const userData = userDocSnapshot.data();
      const savedEvents = userData.savedEvents || [];
      const updatedSavedEvents = savedEvents.filter((id) => id !== eventid);

      await updateDoc(userDocRef, {
        savedEvents: updatedSavedEvents,
      });

      console.log("Event ID deleted: ", eventid);
    } else {
      console.log("User document does not exist.");
    }
  } catch (error) {
    console.log("Error deleting event ID: ", error.message);
  }
};
