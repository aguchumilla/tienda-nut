import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (producto, cantidad = 1) => {
    const existe = cart.find((item) => item.id === producto.id);

    if (existe) {
      // Si ya existe lo asocio y sumo la cantidad al existente
      setCart(
        cart.map((item) =>
          item.id === producto.id
            ? { ...item, quantity: item.quantity + cantidad }
            : item
        )
      );
    } else {
      // Si no esta se agrega con spread operator
      setCart([...cart, { ...producto, quantity: cantidad }]);
    }
  };

  // Vaciar el carrito
  const clearCart = () => {
    setCart([]);
  };

  // Cantidad total de unidades (globito del navbar)
  const getCartQuantity = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Monto total de la compra
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.precio * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        clearCart,
        getCartQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};
