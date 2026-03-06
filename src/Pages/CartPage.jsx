import React from 'react'
import { useSelector } from 'react-redux'
import CartProductCard from '../Components/CartProductCard'

const CartPage = () => {

    const{items,status,totalAmount}=useSelector((state)=>state.cart)
    console.log('cartPage',items,'status',status)
    console.log('total..->',totalAmount)

  return (
    <div>
      <h1>CartPage</h1>
      <h1>{totalAmount}</h1>
      {items.map((item)=>(
        <CartProductCard item={item}/>
      ))}
    </div>
  )
}

export default CartPage
