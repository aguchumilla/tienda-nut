import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/useCart.js';
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";

function DetallePagina() {
  //saque el id de la URL
  const { id } = useParams();
  const { addToCart } = useCart(); 

  //Estados locales para el producto indiv
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarProducto = async () => {
      setCargando(true);
      setError(null);
      setProducto(null);

      try {
        const referencia = doc(db, "Productos nacionales", id);
        const respuesta = await getDoc(referencia);

        if (respuesta.exists()) {
          setProducto({ ...respuesta.data(), id: respuesta.id });
        } else {
          setError("Producto no encontrado");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarProducto();
  }, [id]);

  if (cargando) return <p style={{ padding: '2rem' }}>Cargando detalle...</p>;
  if (error) return <p style={{ padding: '2rem', color: 'red' }}>{error}</p>;
  if (!producto) return null;

  return (
    <section style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <Helmet>
        <title>{producto.nombre} | Nut</title>
        <meta
          name="description"
          content={`${producto.descripcion} Compralo en Tienda Nut.`}
        />
      </Helmet>
      <Link
        to="/productos"
        style={{
          display: "inline-block",
          marginBottom: "1rem",
          color: "#2e7d32",
        }}
      >
        Volver al catálogo
      </Link>

      <div
        style={{
          border: "1px solid #eee",
          borderRadius: "8px",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <img
          src={producto.imagen}
          alt={producto.nombre}
          style={{
            width: "100%",
            maxHeight: "300px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
        <h2>{producto.nombre}</h2>
        <p style={{ color: "#666", fontStyle: "italic" }}>
          {producto.descripcion}
        </p>
        <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
          ${producto.precio}
        </p>
        <p style={{ color: "#888" }}>
          Stock disponible: {producto.stock} unidades
        </p>

        <button
          onClick={() => {
            addToCart(producto, 1);
            toast.success(`${producto.nombre} agregado al carrito`);
          }}
          style={{
            padding: "10px 20px",
            background: "#2e7d32",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Agregar al Carrito
        </button>
      </div>
    </section>
  );
}

export default DetallePagina;
