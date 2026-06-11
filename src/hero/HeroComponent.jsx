import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../hero/Hero.css";

const HeroComponent = () => {
  return (
    <div className="hero-section">
      <Container fluid className="hero-content">
        <Row className="align-items-center h-100">
          <Col xs={12} md={6} className="hero-text slide-in-left">
            <h1 className="hero-title">
              Los Mejores <span className="text-accent">Perfumes</span> del
              Mercado
            </h1>
            <p className="hero-subtitle">
              Descubre nuestra exclusiva colección de fragancias árabes,
              diseñador y nicho. Calidad premium a los mejores precios.
            </p>
            <div className="hero-buttons gap-3">
              <Button
                as={Link}
                to="/category/Árabes"
                className="btn-primary-custom"
              >
                Explorar Árabes
              </Button>
              <Button
                as={Link}
                to="/category/Diseñador"
                className="btn-secondary-custom"
              >
                Ver Diseñador
              </Button>
            </div>
          </Col>
          <Col xs={12} md={6} className="hero-image slide-in-right">
            <div className="image-container">
              <svg
                className="hero-decoration"
                viewBox="0 0 300 300"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="150"
                  cy="150"
                  r="130"
                  fill="none"
                  stroke="#e94560"
                  strokeWidth="2"
                  opacity="0.3"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="100"
                  fill="none"
                  stroke="#e94560"
                  strokeWidth="2"
                  opacity="0.2"
                />
              </svg>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroComponent;
