import React from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../itemListContainer/Item.css";

const Item = ({ producto }) => {
  return (
    <Card className="item-card card-hover h-100">
      <div className="image-wrapper">
        <Card.Img variant="top" src={producto.img} className="item-image" />
        <div className="price-badge">${producto.price}</div>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="item-title">{producto.name}</Card.Title>
        <Button
          as={Link}
          to={`/producto/${producto.id}`}
          className="btn-details mt-auto"
        >
          Ver Detalles
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Item;
