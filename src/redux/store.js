import { configureStore } from "@reduxjs/toolkit";
import detailReducer from "./detailSlice";

const store = configureStore({ reducer: detailReducer });

export default store;
