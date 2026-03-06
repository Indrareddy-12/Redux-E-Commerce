import React from "react";
import { useDispatch } from "react-redux";
import { addToCart, getTotal } from "../slices/CartSlice";

const ProductCart = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="p-4 border w-50">
      <img className="h-30 w-30 object-cover" src={item.image} />
      <h2>{item.title}</h2>
      <p>{item.price}</p>
      <button
        onClick={() => {
          dispatch(addToCart(item), dispatch(getTotal()));
        }}
        className="px-2 border rounded active:scale-x-120 hover:bg-amber-800 "
      >
        addToCart
      </button>
    </div>
  );
};

export default ProductCart;
