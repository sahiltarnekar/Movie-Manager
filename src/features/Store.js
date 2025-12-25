import { configureStore } from "@reduxjs/toolkit";
import movieSlice from "./MovieSlice";

const store = configureStore({
  reducer: movieSlice,
});

export default store;
