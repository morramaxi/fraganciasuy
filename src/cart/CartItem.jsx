import React, { useContext } from "react";
import { Button, Card, Container, Row, Col } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";
import CartItemCount from "./CartItemCount";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

const CartItem = ({ perfume }) => {
  const { itemSubtotal, itemTotal, deleteItem } = useContext(CartContext);

  return (
    <Card className="cart-item-card mb-4">
      <Card.Body>
        <Row className="align-items-center">
          <Col xs={12} md={3} className="text-center mb-3 mb-md-0">
            <Card.Img
              src={perfume.img}
              className="cart-item-image"
              style={{ maxWidth: "150px", height: "auto" }}
            />
          </Col>

          <Col xs={12} md={3} className="mb-3 mb-md-0">
            <Card.Title className="cart-item-name">{perfume.name}</Card.Title>
            <Card.Text className="cart-item-price">
              Precio unitario: <strong>${perfume.price}</strong>
            </Card.Text>
          </Col>

          <Col
            xs={12}
            md={3}
            className="mb-3 mb-md-0 d-flex flex-column align-items-center"
          >
            <p
              style={{
                marginBottom: "10px",
                fontSize: "0.9rem",
                color: "#666",
              }}
            >
              Cantidad:
            </p>
            <CartItemCount perfume={perfume} />
          </Col>

          <Col
            xs={12}
            md={3}
            className="d-flex flex-column align-items-center gap-2"
          >
            <div style={{ textAlign: "center", width: "100%" }}>
              <p
                style={{
                  marginBottom: "5px",
                  fontSize: "0.9rem",
                  color: "#666",
                }}
              >
                Subtotal
              </p>
              <p
                style={{
                  fontSize: "1.3rem",
                  fontWeight: "700",
                  color: "#1a1a2e",
                  margin: "0",
                }}
              >
                ${itemSubtotal(perfume)?.toFixed(2)}
              </p>
            </div>
            <div style={{ textAlign: "center", width: "100%" }}>
              <p
                style={{
                  marginBottom: "5px",
                  fontSize: "0.9rem",
                  color: "#666",
                }}
              >
                Con IVA
              </p>
              <p
                style={{
                  fontSize: "1.3rem",
                  fontWeight: "700",
                  color: "#e94560",
                  margin: "0",
                }}
              >
                ${itemTotal(perfume)?.toFixed(2)}
              </p>
            </div>
            <Button
              onClick={() => deleteItem(perfume)}
              className="btn-remove mt-2"
              style={{ width: "100%", padding: "8px", fontSize: "0.9rem" }}
            >
              <Trash className="me-2" />
              Eliminar
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default CartItem;
