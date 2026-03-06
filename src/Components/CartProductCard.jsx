import React from "react";
import { decreaseCount, getTotal, increaseCount, removeFromCart } from "../slices/CartSlice";
import { useDispatch } from "react-redux";

const CartProductCard = ({ item }) => {
  const dispatch = useDispatch();
  return (
    <div className="p-4 border w-80 m-3">
      <img className="h-30 w-30 object-cover" src={item.image} />
      <h2>{item.title}</h2>
      <p>{item.price}</p>
      <div className="flex justify-between">
        <button onClick={()=>dispatch(decreaseCount(item))} className="border px-2 active:scale-75">decrease</button>
        <span>quantity: {item.quantity}</span>
        <button onClick={()=>dispatch(increaseCount(item))} className="border px-2 active:scale-75">increase</button>
      </div>

      <button
        onClick={() => dispatch(removeFromCart(item), dispatch(getTotal()))}
        className="px-2 border rounded active:scale-x-120 hover:bg-amber-800 "
      >
        removeFromCart
      </button>
    </div>
  );
};

export default CartProductCard;
