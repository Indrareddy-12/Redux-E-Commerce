import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cartSlice",
  initialState: { items: [], totalAmount: 0 },
  reducers: {
    addToCart: (state, action) => {
      console.log("Added to cart", action.payload);
      const existingItem = state.items.find(
        (product) => product.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      console.log("removing from cart", action.payload);
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },

    increaseCount: (state, action) => {
      console.log("increasing quantity");
      const product = state.items.find((item) => item.id === action.payload);
      if (product) {
        product.quantity += 1;
      }
    },
    decreaseCount: (state, action) => {
      console.log("decreasing quantity");

      const product = state.items.find((item) => item.id === action.payload);
      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },
    getTotal: (state, action) => {
      state.totalAmount = state.items.reduce(
        (acc, item) => acc + item.quantity * item.price,
        0,
      );
    },
  },
});
export const {
  addToCart,
  removeFromCart,
  increaseCount,
  decreaseCount,
  getTotal,
} = cartSlice.actions;
export default cartSlice.reducer;
