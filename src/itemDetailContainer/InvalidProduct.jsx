import React from "react";
import { Button, Container } from "react-bootstrap";
import { XCircle } from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const InvalidProduct = () => {
  return (
    <Container
      fluid
      className="d-flex flex-column gap-5 justify-content-center align-items-center"
      style={{ width: "100%", height: "100vh" }}
    >
      <XCircle style={{ width: "200px", height: "200px" }} />
      <h3>El producto seleccionado no existe!</h3>
      <Button as={Link} to="/">
        Volver al inicio
      </Button>
    </Container>
  );
};

export default InvalidProduct;
