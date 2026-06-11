import React from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-custom">
      <Container fluid className="py-5">
        <Row className="mb-4">
          <Col xs={12} md={4} className="mb-4 mb-md-0 footer-section">
            <h5 className="fw-bold mb-3" style={{ color: "#e94560" }}>
              FraganciasUY
            </h5>
            <p className="footer-desc" style={{ color: "#ffffff" }}>
              Tu tienda de confianza para los mejores perfumes. Calidad
              garantizada, precios accesibles y envíos a todo el país.
            </p>
            <div className="social-links mt-3">
              <a href="#" className="social-link">
                Facebook
              </a>
              <a href="#" className="social-link">
                Instagram
              </a>
              <a href="#" className="social-link">
                WhatsApp
              </a>
            </div>
          </Col>

          <Col xs={12} md={4} className="mb-4 mb-md-0 footer-section">
            <h6 className="fw-bold mb-3">Categorías</h6>
            <Nav className="flex-column gap-2">
              <Nav.Link
                as={NavLink}
                to="/category/Árabes"
                className="footer-link"
              >
                Perfumes Árabes
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/category/Diseñador"
                className="footer-link"
              >
                Perfumes Diseñador
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/category/Nicho"
                className="footer-link"
              >
                Perfumes Nicho
              </Nav.Link>
            </Nav>
          </Col>

          <Col xs={12} md={4} className="footer-section">
            <h6 className="fw-bold mb-3">Contacto</h6>
            <p className="mb-2" style={{ color: "#ffffff" }}>
              <i className="bi bi-envelope"></i> info@fragranciasuy.com
            </p>
            <p style={{ color: "#ffffff" }}>
              <i className="bi bi-geo-alt"></i> Montevideo, Uruguay
            </p>
          </Col>
        </Row>

        <hr className="border-secondary my-4" />

        <Row className="align-items-center">
          <Col xs={12} md={6} className="text-center text-md-start">
            <p className="mb-0" style={{ color: "#ffffff" }}>
              © 2026 FraganciasUY. Todos los derechos reservados.
            </p>
          </Col>
          <Col
            xs={12}
            md={6}
            className="text-center text-md-end mt-3 mt-md-0"
          ></Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
