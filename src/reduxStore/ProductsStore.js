import { configureStore, createReducer } from "@reduxjs/toolkit";
import productsReducer from "../slices/productStore";
import cartReducer from "../slices/CartSlice";

export const Store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});
