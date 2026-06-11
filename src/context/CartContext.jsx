import React, { useState } from "react";

export const CartContext = React.createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const addToCart = (perfume, cantidad) => {
    const id = perfume.id;
    const stockDisponible = perfume.stock;
    const index = cart.findIndex((item) => item.perfume.id === id);
    if (index === -1) {
      if (cantidad <= stockDisponible) {
        setCartCount(cartCount + cantidad);
        setCart([...cart, { perfume: perfume, cantidad: cantidad }]);
      } else {
        console.warn("No hay suficiente stock disponible");
      }
    } else {
      const cantidadActualEnCarrito = cart[index].cantidad;
      if (cantidadActualEnCarrito + cantidad <= stockDisponible) {
        const newCart = cart.map((item, i) => {
          if (i === index) {
            setCartCount(cartCount + cantidad);
            return {
              ...item,
              cantidad: item.cantidad + cantidad,
            };
          }
          return item;
        });
        setCart(newCart);
      } else {
        console.warn("Acción bloqueada: Supera el stock disponible");
      }
    }
  };
  const removeToCart = (perfume) => {
    const id = perfume.id;
    let newCart = [...cart];
    const i = newCart.findIndex((item) => item.perfume.id === id);
    if (i !== -1) {
      newCart[i].cantidad === 1
        ? newCart.splice(i, 1)
        : (newCart[i].cantidad = newCart[i].cantidad - 1);
      setCartCount(cartCount - 1);
    }
    setCart(newCart);
  };
  const removeCart = () => {
    setCart([]);
    setCartCount(0);
  };
  const deleteItem = (perfume) => {
    const id = perfume.id;
    let newCart = [...cart];
    const i = newCart.findIndex((item) => item.perfume.id === id);
    if (i !== -1) {
      newCart.splice(i, 1);
      setCartCount(cartCount - newCart[i].cantidad);
    }
    setCart(newCart);
  };
  const itemSubtotal = (perfume) => {
    const id = perfume.id;
    const i = cart.findIndex((item) => item.perfume.id === id);
    if (i !== -1) {
      return cart[i].cantidad * cart[i].perfume.price;
    } else {
      return;
    }
  };
  const itemTotal = (perfume) => {
    const id = perfume.id;
    const i = cart.findIndex((item) => item.perfume.id === id);
    if (i !== -1) {
      return cart[i].cantidad * cart[i].perfume.price * 1.22;
    } else {
      return;
    }
  };
  const cartSubtotal = () => {
    let subtotal = 0;
    cart.map((item) => {
      subtotal += item.perfume.price * item.cantidad;
    });
    return subtotal;
  };
  const cartTotal = () => {
    let total = 0;
    cart.map((item) => {
      total += item.perfume.price * item.cantidad;
    });
    return total * 1.22;
  };
  return (
    <CartContext.Provider
      value={{
        addToCart,
        removeToCart,
        removeCart,
        deleteItem,
        cart,
        cartCount,
        itemSubtotal,
        itemTotal,
        cartSubtotal,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
