import React from "react";
import { EmojiFrown } from "react-bootstrap-icons";
import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Cart.css";

const EmptyCart = () => {
  return (
    <Container fluid className="empty-cart-container">
      <div className="empty-cart-content">
        <div className="empty-icon">
          <EmojiFrown
            style={{ width: "150px", height: "150px", color: "#e94560" }}
          />
        </div>
        <h2
          style={{
            color: "#1a1a2e",
            fontSize: "2.5rem",
            fontWeight: "700",
            marginTop: "30px",
          }}
        >
          Tu carrito está vacío
        </h2>
        <p style={{ color: "#666", fontSize: "1.1rem", marginBottom: "40px" }}>
          Parece que aún no has agregado ningún perfume. ¡Explora nuestra
          colección!
        </p>
        <Button
          as={Link}
          to="/"
          style={{
            background: "linear-gradient(135deg, #e94560, #ff6b7a)",
            border: "none",
            padding: "12px 50px",
            borderRadius: "50px",
            fontSize: "1.1rem",
            fontWeight: "600",
          }}
        >
          Ir a Comprar Perfumes
        </Button>
      </div>
    </Container>
  );
};

export default EmptyCart;
