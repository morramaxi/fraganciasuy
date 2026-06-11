import React from "react";
import { Container, Spinner } from "react-bootstrap";

const LoaderComponent = () => {
  return (
    <Container
      className="d-flex flex-column gap-3 justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <h3>Cargando Productos</h3>
      <Spinner animation="border" role="status"></Spinner>
    </Container>
  );
};

export default LoaderComponent;
