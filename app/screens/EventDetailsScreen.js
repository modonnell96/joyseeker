import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, TextInput, ScrollView } from "react-native";

import { getEvent } from "../api";
import colors from "../config/colors";
import PlainScreen from "../components/PlainScreen";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import { formatDate } from "../helpers/listHelpers";
import defaultStyles from "../config/defaultStyles";
import AttendeeIcon from "../components/AttendeeIcon";
import Comment from "../components/Comment";
import TextInputBar from "../components/TextInputBar";

// firebase imports
import { auth, db } from "../config/firebaseConfig";
import {
  doc,
  updateDoc,
  getDoc,
  serverTimestamp,
  arrayUnion,
  addDoc,
  collection,
} from "firebase/firestore";

function EventDetailsScreen({ route }) {
  const event = route.params;

  const [eventDetails, setEventDetails] = useState([]);
  const [attendees, setAttendees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([]);
  const [textInputHeight, setTextInputHeight] = useState(35);

  const attendEvent = async (eventid) => {
    try {
      const uid = auth.currentUser.uid;
      const userDocRef = doc(db, "users", uid);
      const eventDocRef = doc(db, "events", eventid);
      const eventDocSnapshot = await getDoc(eventDocRef);
      if (eventDocSnapshot.exists()) {
        const eventDocData = eventDocSnapshot.data();
        const attendees = eventDocData.attendees || [];
        if (!attendees.includes(userDocRef)) {
          await updateDoc(eventDocRef, {
            attendees: arrayUnion(userDocRef),
          });
          console.log("User added to attendees.");
        } else {
          console.log("User is already attending the event.");
        }
      } else {
        console.log("Event document does not exist");
      }
    } catch (error) {
      console.log("Error adding user to attendees: ", error.message);
    }
  };

  const fetchAttendees = async () => {
    try {
      const eventDocRef = doc(db, "events", event.event_id);
      const eventDocSnapshot = await getDoc(eventDocRef);
      if (eventDocSnapshot.exists()) {
        const eventDocData = eventDocSnapshot.data();
        const attendeeReferences = eventDocData.attendees || [];

        // fetch user data for each attendee
        const attendeeDataPromises = attendeeReferences.map(
          async (attendeeRef) => {
            const userDocSnapshot = await getDoc(attendeeRef);
            if (userDocSnapshot.exists()) {
              return userDocSnapshot.data();
            } else {
              return null;
            }
          }
        );

        // Resolve all user data promises
        const attendeesData = await Promise.all(attendeeDataPromises);

        // Filter out any attendees who don't have a corresponding user document
        const validAttendeesData = attendeesData.filter(
          (data) => data !== null
        );
        setAttendees(validAttendeesData);
      } else {
        console.log("Event document does not exist");
      }
    } catch (error) {
      console.log("Error fetching attendees: ", error.message);
    }
  };

  const fetchComments = async () => {
    try {
      const eventDocRef = doc(db, "events", event.event_id);
      const eventDocSnapshot = await getDoc(eventDocRef);
      if (eventDocSnapshot.exists()) {
        const eventDocData = eventDocSnapshot.data();
        const commentReferences = eventDocData.comments || [];

        // fetch comment data for each comment ref
        const commentDataPromises = commentReferences.map(
          async (commentReference) => {
            try {
              const commentDocSnapshot = await getDoc(commentReference);
              if (commentDocSnapshot.exists()) {
                return commentDocSnapshot.data();
              } else {
                console.log(
                  "Comment document does not exist for ref:",
                  commentReference.id
                );
                return null;
              }
            } catch (error) {
              console.log("Error fetching comment data: ", error.message);
              return null;
            }
          }
        );
        // resolve comment data promises
        const commentData = await Promise.all(commentDataPromises);
        setComments(commentData);
      } else {
        console.log("Event document does not exist.");
      }
    } catch (error) {
      console.log("Error fetching comments: ", error.message);
    }
  };

  const postComment = async () => {
    try {
      const uid = auth.currentUser.uid;
      const userDocRef = doc(db, "users", uid);
      const userDocSnapshot = await getDoc(userDocRef);
      if (userDocSnapshot.exists()) {
        const userData = userDocSnapshot.data();
        const username = userData.forename;

        const commentData = {
          userDocRef: userDocRef,
          username: username,
          text: newComment,
          timestamp: serverTimestamp(),
          replies: [],
        };
        const newCommentRef = await addDoc(
          collection(db, "comments"),
          commentData
        );
        // const commentId = newCommentRef.id;
        // link new comment to the corresponding event via comments array
        const eventDocRef = doc(db, "events", event.event_id);
        await updateDoc(eventDocRef, {
          comments: arrayUnion(newCommentRef),
        });
        console.log("Comment posted successfully.");
      } else {
        console.log("User document does not exist.");
      }
    } catch (error) {
      console.log("Error posting comment: ", error.message);
    }
  };

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const fetchedEvent = await getEvent(event.event_id);
        setEventDetails(fetchedEvent);
        setIsLoading(false);
        console.log(fetchedEvent);
      } catch (error) {
        console.log("Error fetching event details: ", error);
        setIsLoading(false);
      }
    };
    fetchAttendees();
    fetchEventDetails();
    fetchComments();
  }, [event.event_id]);

  useEffect(() => {
    fetchComments();
  }, [comments]);

  useEffect(() => {
    fetchAttendees();
  }, [attendees]);

  return (
    <PlainScreen style={styles.screen}>
      <View style={styles.container}>
        <ScrollView>
          <View style={styles.headerContainer}>
            {eventDetails.imageUrl && (
              <Image
                style={styles.image}
                source={{ uri: eventDetails.imageUrl }}
              />
            )}

            <View style={styles.detailsContainer}>
              <AppText style={defaultStyles.subtitle}>
                {eventDetails.name}
              </AppText>
              <AppText style={defaultStyles.buttonText}>
                {formatDate(eventDetails.start_ts)}
              </AppText>
              <AppText style={defaultStyles.buttonText}>
                {eventDetails.place_name}
              </AppText>
            </View>
          </View>

          <View>
            <AppText style={defaultStyles.subtitle}>Attendees</AppText>
            <ScrollView horizontal={true} style={styles.attendeeContainer}>
              {attendees.map((attendee, index) => (
                <AttendeeIcon
                  key={index}
                  forename={attendee.forename}
                  profilePicture={attendee.profilePicture}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.aboutContainer}>
            <AppText style={defaultStyles.subtitle}>About</AppText>
            <ScrollView>
              <AppText>{eventDetails.description}</AppText>
            </ScrollView>
          </View>

          <View style={styles.commentContainer}>
            <AppText style={defaultStyles.subtitle}>Comments</AppText>
            <TextInputBar
              placeholder="Post a comment"
              onChangeText={setNewComment}
              onSubmitEditing={postComment}
            ></TextInputBar>
            <ScrollView>
              {comments.map((comment, index) => (
                <Comment
                  key={index}
                  comment={comment.text}
                  username={comment.username}
                  userDocRef={comment.userDocRef}
                  timestamp={comment.timestamp}
                />
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      </View>

      <View style={styles.bottomButtonContainer}>
        <AppButton
          title="Attend"
          onPress={() => attendEvent(event.event_id)}
          buttonStyle={styles.button}
          color={colors.white}
        ></AppButton>
      </View>
    </PlainScreen>
  );
}

const styles = StyleSheet.create({
  aboutContainer: {
    height: 410,
    marginBottom: 10,
  },
  commentContainer: {
    height: 500,
  },
  button: {
    backgroundColor: colors.red,
    width: "100%",
  },
  bottomButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
  },
  attendeeContainer: {
    marginVertical: 5,
  },
  screen: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignContent: "center",
    marginHorizontal: 10,
  },
  headerContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },
  detailsContainer: {
    padding: 10,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "black",
  },
  userContainer: {
    marginVertical: 40,
  },
});

export default EventDetailsScreen;
