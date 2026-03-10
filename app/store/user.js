import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profilePicture: null,
  savedEvents: [],
  attending: [],
  interests: [],
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    // actions => action handlers
    updateProfilePic: (state, action) => {
      state.profilePicture = action.payload.description;
    },
    saveEvent: (state, action) => {
      state.savedEvents.push(action.payload.description);
    },
    removeSavedEvent: (state, action) => {
      state.savedEvents = state.savedEvents.filter(
        (event) => event !== action.payload.description
      );
    },
    attendEvent: (state, action) => {
      state.attending.push(action.payload.description);
    },
    unattendEvent: (state, action) => {
      state.attending = state.attending.filter(
        (event) => event !== action.payload.description
      );
    },
    addInterest: (state, action) => {
      state.interests.push(action.payload);
    },
    removeInterest: (state, action) => {
      state.interests = state.interests.filter(
        (interest) => interest !== action.payload
      );
    },
  },
});

export const {
  updateProfilePic,
  attendEvent,
  unattendEvent,
  saveEvent,
  removeSavedEvent,
  addInterest,
  removeInterest,
} = userSlice.actions;

export default userSlice.reducers;
