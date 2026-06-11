import React, { useContext, useState } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { Plus, Dash } from "react-bootstrap-icons";
import { CartContext } from "../context/CartContext";
import "./ItemDetail.css";

const ItemCount = ({ perfume }) => {
  const { stock } = perfume;
  const { addToCart } = useContext(CartContext);
  const [count, setCount] = useState(1);

  return (
    <Container fluid className="item-count-container">
      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <Button
          onClick={() => {
            if (count > 1) {
              setCount(count - 1);
            }
          }}
          style={{
            background: "#e94560",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            padding: "0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: count > 1 ? "pointer" : "not-allowed",
            opacity: count > 1 ? "1" : "0.5",
          }}
        >
          <Dash style={{ color: "white", fontSize: "1.3rem" }} />
        </Button>

        <div
          style={{
            fontSize: "1.5rem",
            fontWeight: "700",
            color: "#1a1a2e",
            minWidth: "50px",
            textAlign: "center",
          }}
        >
          {count}
        </div>

        <Button
          onClick={() => {
            if (count < stock) {
              setCount(count + 1);
            }
          }}
          style={{
            background: "#28a745",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            padding: "0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: count < stock ? "pointer" : "not-allowed",
            opacity: count < stock ? "1" : "0.5",
          }}
        >
          <Plus style={{ color: "white", fontSize: "1.3rem" }} />
        </Button>
      </div>

      <Button
        onClick={() => {
          addToCart(perfume, count);
        }}
        className="item-count-btn"
        style={{
          flex: "1",
          background: "linear-gradient(135deg, #e94560, #ff6b7a)",
          border: "none",
          padding: "12px 30px",
          borderRadius: "8px",
          fontWeight: "600",
          fontSize: "1rem",
          color: "white",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
      >
        Agregar al Carrito
      </Button>
    </Container>
  );
};

export default ItemCount;
