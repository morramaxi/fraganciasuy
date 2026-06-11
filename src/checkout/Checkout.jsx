import React, { useContext, useState, useEffect } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { CartContext } from "../context/CartContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../service/firebase";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  //2.12.18
  const { cart, cartTotal, removeCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [buyer, setBuyer] = useState({});
  const [orderId, setOrderId] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Redirigir si el carrito está vacío (pero no si ya hay una orden completada)
  useEffect(() => {
    if (cart.length === 0 && !orderId) {
      navigate("/cart");
    }
  }, [cart, orderId, navigate]);

  const validateForm = (data) => {
    const newErrors = {};

    // Validar nombre
    if (!data.name || data.name.trim() === "") {
      newErrors.name = "El nombre es requerido";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(data.name)) {
      newErrors.name = "El nombre solo debe contener letras";
    }

    // Validar apellido
    if (!data.lastName || data.lastName.trim() === "") {
      newErrors.lastName = "El apellido es requerido";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(data.lastName)) {
      newErrors.lastName = "El apellido solo debe contener letras";
    }

    // Validar email
    if (!data.email || data.email.trim() === "") {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Ingresa un email válido";
    }

    // Validar dirección
    if (!data.address || data.address.trim() === "") {
      newErrors.address = "La dirección es requerida";
    }

    return newErrors;
  };

  const buyerData = (e) => {
    const { name, value } = e.target;
    setBuyer({
      ...buyer,
      [name]: value,
    });
    // Limpiar error del campo al escribir
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };
  const terminarCompra = async (e) => {
    e.preventDefault();

    // Validar el formulario
    const validationErrors = validateForm(buyer);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    let orden = {
      comprador: buyer,
      carrito: cart,
      total: cartTotal(),
      fecha: serverTimestamp(),
    };

    const orderColl = collection(db, "orders");
    try {
      setLoading(true);
      const res = await addDoc(orderColl, orden);
      removeCart();
      setOrderId(res.id);
    } catch (err) {
      console.error(err);
      setErrors({ submit: "Error al procesar la compra. Intenta nuevamente." });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {orderId ? (
        <Container
          style={{ minHeight: "80vh" }}
          fluid
          className="d-flex align-items-center justify-content-center p-4"
        >
          <div
            className="text-center checkout-success"
            style={{ maxWidth: "600px" }}
          >
            <div className="success-icon mb-4">✓</div>
            <h2
              className="mb-3"
              style={{
                color: "#1a1a2e",
                fontSize: "2.5rem",
                fontWeight: "700",
              }}
            >
              ¡Muchas gracias por tu compra!
            </h2>
            <p
              className="lead mb-4"
              style={{ color: "#666", fontSize: "1.1rem" }}
            >
              Tu pedido ha sido procesado exitosamente
            </p>
            <div
              className="order-info mb-4"
              style={{
                backgroundColor: "#f5f5f5",
                padding: "20px",
                borderRadius: "10px",
                border: "2px solid #e94560",
              }}
            >
              <p style={{ marginBottom: "10px", color: "#666" }}>
                Número de Orden:
              </p>
              <p
                style={{
                  fontSize: "1.8rem",
                  fontWeight: "700",
                  color: "#e94560",
                  margin: "0",
                  wordBreak: "break-all",
                }}
              >
                {orderId}
              </p>
            </div>
            <p className="mb-4" style={{ color: "#666", fontSize: "0.95rem" }}>
              Recibirás un email de confirmación con los detalles de tu compra.
              Revisa tu bandeja de entrada y spam.
            </p>
            <Link
              to="/"
              className="btn btn-primary"
              style={{
                background: "linear-gradient(135deg, #e94560, #ff6b7a)",
                border: "none",
                padding: "12px 40px",
                borderRadius: "50px",
                fontSize: "1rem",
                fontWeight: "600",
              }}
            >
              Volver a Home
            </Link>
          </div>
        </Container>
      ) : (
        <Container fluid className="checkout-container py-5">
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <h2
              className="mb-5 text-center"
              style={{ color: "#1a1a2e", fontSize: "2rem", fontWeight: "700" }}
            >
              Completa tu Compra
            </h2>
            <Form className="checkout-form" onSubmit={terminarCompra}>
              {errors.submit && (
                <div
                  className="alert alert-danger"
                  role="alert"
                  style={{ borderRadius: "10px", border: "1px solid #d63447" }}
                >
                  {errors.submit}
                </div>
              )}
              <Form.Group controlId="formName" className="mb-4">
                <Form.Label
                  style={{
                    fontWeight: "600",
                    color: "#1a1a2e",
                    marginBottom: "10px",
                  }}
                >
                  Nombre
                </Form.Label>
                <Form.Control
                  name="name"
                  type="text"
                  placeholder="Ingresa tu nombre"
                  onChange={buyerData}
                  isInvalid={!!errors.name}
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    padding: "10px 15px",
                  }}
                />
                <Form.Control.Feedback
                  type="invalid"
                  style={{ display: "block", marginTop: "5px" }}
                >
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="formLastName" className="mb-4">
                <Form.Label
                  style={{
                    fontWeight: "600",
                    color: "#1a1a2e",
                    marginBottom: "10px",
                  }}
                >
                  Apellido
                </Form.Label>
                <Form.Control
                  name="lastName"
                  type="text"
                  placeholder="Ingresa tu apellido"
                  onChange={buyerData}
                  isInvalid={!!errors.lastName}
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    padding: "10px 15px",
                  }}
                />
                <Form.Control.Feedback
                  type="invalid"
                  style={{ display: "block", marginTop: "5px" }}
                >
                  {errors.lastName}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="formEmail" className="mb-4">
                <Form.Label
                  style={{
                    fontWeight: "600",
                    color: "#1a1a2e",
                    marginBottom: "10px",
                  }}
                >
                  Correo Electrónico
                </Form.Label>
                <Form.Control
                  name="email"
                  type="email"
                  placeholder="Ingresa tu email"
                  onChange={buyerData}
                  isInvalid={!!errors.email}
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    padding: "10px 15px",
                  }}
                />
                <Form.Control.Feedback
                  type="invalid"
                  style={{ display: "block", marginTop: "5px" }}
                >
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="formAdress" className="mb-5">
                <Form.Label
                  style={{
                    fontWeight: "600",
                    color: "#1a1a2e",
                    marginBottom: "10px",
                  }}
                >
                  Dirección
                </Form.Label>
                <Form.Control
                  name="address"
                  type="text"
                  placeholder="Ingresa tu dirección"
                  onChange={buyerData}
                  isInvalid={!!errors.address}
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    padding: "10px 15px",
                  }}
                />
                <Form.Control.Feedback
                  type="invalid"
                  style={{ display: "block", marginTop: "5px" }}
                >
                  {errors.address}
                </Form.Control.Feedback>
              </Form.Group>
              <Button
                type="submit"
                disabled={loading}
                style={{
                  background: loading
                    ? "#ccc"
                    : "linear-gradient(135deg, #e94560, #ff6b7a)",
                  border: "none",
                  padding: "12px 40px",
                  borderRadius: "50px",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  width: "100%",
                  color: "white",
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {loading ? "Procesando..." : "Terminar Compra"}
              </Button>
            </Form>
          </div>
        </Container>
      )}
    </>
  );
};

export default Checkout;
