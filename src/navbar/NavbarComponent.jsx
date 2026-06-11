import { Container } from "react-bootstrap";
import { Navbar } from "react-bootstrap";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import React from "react";
import CartWidget from "./CartWidget";
import "./Navbar.css";

const NavbarComponent = () => {
  const filters = [
    { name: "Árabes", id: "2" },
    { name: "Diseñador", id: "3" },
    { name: "Nicho", id: "4" },
  ];
  return (
    <Navbar
      sticky="top"
      style={{
        height: "80px",
        backgroundColor: "#1a1a2e",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
      expand="lg"
      data-bs-theme="dark"
    >
      <Container fluid className="px-4">
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="fw-bold"
          style={{
            fontSize: "1.5rem",
            color: "#e94560",
            letterSpacing: "0.5px",
          }}
        >
          FraganciasUY
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse
          id="basic-navbar-nav"
          className="justify-content-center"
        >
          <Nav className="ms-auto me-4 gap-3">
            {filters.map((filter) => {
              return (
                <Nav.Link
                  key={filter.id}
                  as={NavLink}
                  to={`/category/${filter.name}`}
                  style={({ isActive }) => ({
                    color: isActive ? "#e94560" : "white",
                    fontWeight: isActive ? "bold" : "normal",
                    borderBottom: isActive ? "2px solid #e94560" : "none",
                    paddingBottom: isActive ? "5px" : "0",
                  })}
                  className="nav-link-custom"
                >
                  {filter.name}
                </Nav.Link>
              );
            })}
          </Nav>
        </Navbar.Collapse>
        <CartWidget />
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
