import { configureStore } from "@reduxjs/toolkit";
import feedbackReducer from "./Features/feedbackSlice";

export const store = configureStore({
  reducer: {
    feedback: feedbackReducer,
  },
});