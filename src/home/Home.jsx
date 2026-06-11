import React from "react";
import { Container } from "react-bootstrap";
import HeroComponent from "../hero/HeroComponent";
import ItemListContainer from "../itemListContainer/ItemListContainer";

const Home = () => {
  return (
    <>
      <HeroComponent />
      <section style={{ paddingBottom: "60px" }}>
        <Container>
          <h2
            style={{
              textAlign: "center",
              marginTop: "60px",
              marginBottom: "40px",
              color: "#1a1a2e",
              fontSize: "2.5rem",
              fontWeight: "700",
            }}
          >
            Nuestros Productos Destacados
          </h2>
          <ItemListContainer />
        </Container>
      </section>
    </>
  );
};

export default Home;
