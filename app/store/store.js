import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user";

// can provide an object of slice reducers; configure store automatically creates a root reducer by passing them to combineReducers
const store = configureStore({
  reducer: {
    user: userReducer,
  },
  devTools: true,
});

export default store;
