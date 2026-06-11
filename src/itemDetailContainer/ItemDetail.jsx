import React from "react";
import { Button, Card, Container, Row, Col, Badge } from "react-bootstrap";
import ItemCount from "./ItemCount";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ArrowLeft } from "react-bootstrap-icons";
import { Link } from "react-router-dom";
import "./ItemDetail.css";

const ItemDetail = ({ perfume }) => {
  return (
    <Container fluid className="item-detail-container py-5">
      <Container className="mb-4">
        <Link
          to="/"
          style={{
            color: "#e94560",
            textDecoration: "none",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "1.1rem",
          }}
        >
          <ArrowLeft /> Volver a Inicio
        </Link>
      </Container>

      <Container>
        <Row className="align-items-center gap-4">
          <Col xs={12} md={5} className="item-detail-image">
            <Card
              style={{
                border: "none",
                boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
                borderRadius: "15px",
              }}
            >
              <Card.Img
                src={perfume.img}
                style={{
                  padding: "20px",
                  objectFit: "contain",
                  height: "400px",
                }}
              />
            </Card>
          </Col>

          <Col xs={12} md={7} className="item-detail-info">
            <div className="mb-3">
              <Badge
                bg="danger"
                className="me-2"
                style={{ fontSize: "0.9rem", padding: "8px 12px" }}
              >
                {perfume.category}
              </Badge>
            </div>

            <h1
              style={{
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "#1a1a2e",
                marginBottom: "20px",
              }}
            >
              {perfume.name}
            </h1>

            <p
              style={{
                fontSize: "1.1rem",
                color: "#666",
                lineHeight: "1.6",
                marginBottom: "25px",
              }}
            >
              {perfume.description}
            </p>

            <div
              style={{
                background: "linear-gradient(135deg, #e94560, #ff6b7a)",
                color: "white",
                padding: "25px",
                borderRadius: "15px",
                marginBottom: "30px",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "0.95rem",
                  opacity: "0.9",
                }}
              >
                Precio por unidad
              </p>
              <h2
                style={{ margin: "0", fontSize: "2.5rem", fontWeight: "700" }}
              >
                ${perfume.price}
              </h2>
            </div>

            <ItemCount perfume={perfume} />

            <div
              style={{
                marginTop: "30px",
                paddingTop: "30px",
                borderTop: "1px solid #ddd",
              }}
            >
              <h4
                style={{
                  color: "#1a1a2e",
                  marginBottom: "15px",
                  fontWeight: "700",
                }}
              >
                Características
              </h4>
              <ul style={{ color: "#666", lineHeight: "1.8" }}>
                <li>Fragancia de alta calidad</li>
                <li>Envío seguro y rápido</li>
                <li>Garantía de autenticidad</li>
                <li>Devolución en 7 días</li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default ItemDetail;
