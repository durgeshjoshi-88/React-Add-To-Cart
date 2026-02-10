import React, { useContext } from 'react'
import { myContext } from './cartContext';


function Cart() {
  const {cart} =useContext(myContext);
  return (
      <div>
      <h2>Cart </h2>
      {cart.map(item => (
        <p key={item.id}>{item.name} - ₹{item.price}</p>
      ))}
    </div>
  )
}

export default Cart