import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Button, Container } from "react-bootstrap";
import { Plus, Dash } from "react-bootstrap-icons";

const CartItemCount = ({ perfume }) => {
  const { cartCount, removeToCart, addToCart } = useContext(CartContext);
  const [count, setCount] = useState(cartCount);

  return (
    <Container
      fluid
      className="d-flex gap-3 justify-content-center align-items-center"
      style={{ width: "100%" }}
    >
      <Button
        onClick={() => {
          removeToCart(perfume);
          setCount(count - 1);
        }}
        style={{
          background: "#e94560",
          border: "none",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          padding: "0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => (e.target.style.background = "#d63447")}
        onMouseLeave={(e) => (e.target.style.background = "#e94560")}
      >
        <Dash style={{ color: "white", fontSize: "1.2rem" }} />
      </Button>
      <div
        style={{
          fontSize: "1.3rem",
          fontWeight: "700",
          color: "#1a1a2e",
          minWidth: "40px",
          textAlign: "center",
        }}
      >
        {cartCount}
      </div>
      <Button
        onClick={() => {
          addToCart(perfume, 1);
          setCount(count + 1);
        }}
        style={{
          background: "#28a745",
          border: "none",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          padding: "0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => (e.target.style.background = "#218838")}
        onMouseLeave={(e) => (e.target.style.background = "#28a745")}
      >
        <Plus style={{ color: "white", fontSize: "1.2rem" }} />
      </Button>
    </Container>
  );
};

export default CartItemCount;
