import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import Item from "./Item";
import "./Item.css";

const ItemList = ({ productos }) => {
  return (
    <Container fluid className="py-5">
      <Row className="g-4">
        {productos && productos.length > 0 ? (
          productos.map((producto) => (
            <Col
              key={producto.id}
              xs={12}
              sm={6}
              md={4}
              lg={3}
              className="d-flex"
              style={{ minHeight: "400px" }}
            >
              <Item producto={producto} />
            </Col>
          ))
        ) : (
          <Col xs={12} className="text-center py-5">
            <h3 style={{ color: "#666" }}>No se encontraron productos</h3>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default ItemList;
