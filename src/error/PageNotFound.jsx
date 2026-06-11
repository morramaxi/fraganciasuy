import React from "react";
import { Button, Container } from "react-bootstrap";
import { ExclamationCircle } from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <Container
      fluid
      className="d-flex flex-column justify-content-center align-items-center gap-5"
      style={{ width: "100%", height: "100vh" }}
    >
      <ExclamationCircle style={{ width: "200px", height: "200px" }} />
      <h3>ERROR 404</h3>
      <h2>La pagina solicitada no existe</h2>
      <Button as={Link} to="/">
        Volver a inicio
      </Button>
    </Container>
  );
};

export default PageNotFound;
