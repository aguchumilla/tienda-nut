import { useState } from "react";
import { CartContext } from "./cart-context.jsx";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(producto, cantidad = 1) {
    setCart((actual) => {
      const existente = actual.find((item) => item.id === producto.id);

      if (existente) {
        return actual.map((item) =>
          item.id === producto.id
            ? { ...item, quantity: item.quantity + cantidad }
            : item,
        );
      }

      return [...actual, { ...producto, quantity: cantidad }];
    });
  }

  function clearCart() {
    setCart([]);
  }

  function removeItem(id) {
    setCart((actual) => actual.filter((item) => item.id !== id));
  }

  function getCartQuantity() {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }

  function getCartTotal() {
    return cart.reduce((total, item) => total + item.precio * item.quantity, 0);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        clearCart,
        removeItem,
        getCartQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
