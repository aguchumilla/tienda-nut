import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart.js';
import { toast } from "react-toastify";

function CarritoPagina() {
  const { cart, clearCart, removeItem, getCartTotal, getCartQuantity } = useCart();

  //Si el carrito estavacio
  if (cart.length === 0) {
    return (
      <section style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Carrito vacío 🛒</h2>
        <p>No te decidis? Tenemos muchas opciones.</p>
        <Link 
          to="/productos" 
          style={{ display: 'inline-block', marginTop: '1rem', padding: '10px 20px', background: '#2e7d32', color: 'white', textDecoration: 'none', borderRadius: '4px' }}
        >
          Explorar Productos
        </Link>
      </section>
    );
  }

  //Si ya tiene productos 
  return (
    <section style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
      <h2>Tu Carrito de Compras tiene({getCartQuantity()} unidades)</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "1.5rem",
        }}
      >
        {cart.map((item) => (
          <article
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
            }}
          >
            <img
              src={item.imagen}
              alt={item.nombre}
              style={{
                width: "70px",
                height: "70px",
                objectFit: "cover",
                borderRadius: "4px",
              }}
            />

            <div style={{ flex: 1, marginLeft: "15px" }}>
              <h3 style={{ margin: "0 0 5px 0" }}>{item.nombre}</h3>
              <p style={{ margin: 0, color: "#666" }}>
                Precio unitario: ${item.precio}
              </p>
            </div>

            <div style={{ textAlign: "right" }}>
              <p style={{ margin: "0 0 5px 0" }}>
                Cantidad: <strong>{item.quantity}</strong>
              </p>
              <p style={{ margin: 0, fontWeight: "bold" }}>
                Subtotal: ${item.precio * item.quantity}
              </p>
            </div>
            <button onClick={() => removeItem(item.id)}>Quitar</button>
          </article>
        ))}
      </div>

      <div
        style={{
          marginTop: "2rem",
          padding: "1.5rem",
          background: "#f9f9f9",
          borderRadius: "8px",
          textAlign: "right",
        }}
      >
        <h3 style={{ fontSize: "1.5rem", margin: "0 0 1rem 0" }}>
          Total a pagar:{" "}
          <span style={{ color: "#2e7d32" }}>${getCartTotal()}</span>
        </h3>

        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "15px" }}
        >
          {/* boton de vaciar */}
          <button
            onClick={clearCart}
            style={{
              padding: "10px 18px",
              background: "#e53935",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Vaciar Carrito
          </button>

          {/* boton de fin */}
          <button
            onClick={() => toast.success("¡Gracias por tu compra!")}
            style={{
              padding: "10px 24px",
              background: "#2e7d32",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </section>
  );
}

export default CarritoPagina;
