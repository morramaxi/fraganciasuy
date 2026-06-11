import React, { useContext } from "react";
import { Button, Container } from "react-bootstrap";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

const CartList = ({ cart }) => {
  const { cartSubtotal, cartTotal } = useContext(CartContext);

  return (
    <Container fluid className="cart-container">
      <Container className="mb-5">
        <h2
          style={{
            color: "#1a1a2e",
            fontSize: "2.5rem",
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          Mi Carrito de Compras
        </h2>

        {/* Items del carrito */}
        {cart.map((producto) => {
          const { perfume } = producto;
          return <CartItem key={perfume.id} perfume={perfume} />;
        })}

        {/* Totales */}
        <div className="cart-totals">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${cartSubtotal().toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span>IVA (22%):</span>
            <span>${(cartTotal() - cartSubtotal()).toFixed(2)}</span>
          </div>
          <div className="total-row final">
            <span>Total:</span>
            <span>${cartTotal().toFixed(2)}</span>
          </div>

          <Button className="btn-checkout" as={Link} to="/checkout">
            Ir al Checkout
          </Button>
        </div>

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <Button
            as={Link}
            to="/"
            style={{
              background: "transparent",
              border: "2px solid #e94560",
              color: "#e94560",
              padding: "10px 30px",
              borderRadius: "50px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            Seguir Comprando
          </Button>
        </div>
      </Container>
    </Container>
  );
};

export default CartList;
