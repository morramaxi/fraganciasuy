import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import CartList from "./CartList";
import EmptyCart from "./EmptyCart";

const CartContainer = () => {
  const { cart } = useContext(CartContext);
  if (cart.length === 0) {
    return <EmptyCart />;
  } else {
    return <CartList cart={cart} />;
  }
};

export default CartContainer;
