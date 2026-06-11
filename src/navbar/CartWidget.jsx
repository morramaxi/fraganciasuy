import React, { useContext } from "react";
import { Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { CartFill } from "react-bootstrap-icons";
import { CartContext } from "../context/CartContext";
import "./CartWidget.css";

const CartWidget = () => {
  const { cartCount } = useContext(CartContext);
  return (
    <NavLink className="cart-widget" to="/cart">
      {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      <CartFill className="cart-icon" />
    </NavLink>
  );
};

export default CartWidget;
