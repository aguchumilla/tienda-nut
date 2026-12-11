import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';import FormularioProducto from '../components/admin/FormularioProducto';
import { db } from "../firebase/config";

function Gestion() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const respuesta = await getDocs(collection(db, "Productos nacionales"));
        setProductos(
          respuesta.docs.map((documento) => ({
            ...documento.data(),
            id: documento.id,
          })),
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    }

    cargarProductos();
  }, []);

  async function guardarProducto(datos) {
    if (productoAEditar) {
      await updateDoc(
        doc(db, "Productos nacionales", productoAEditar.id),
        datos,
      );

      setProductos((actuales) =>
        actuales.map((producto) =>
          producto.id === productoAEditar.id
            ? { ...datos, id: productoAEditar.id }
            : producto,
        ),
      );
      setProductoAEditar(null);
      return;
    }

    const referencia = await addDoc(
      collection(db, "Productos nacionales"),
      datos,
    );

    setProductos((actuales) => [...actuales, { ...datos, id: referencia.id }]);
  }

  async function confirmarEliminar() {
    try {
      await deleteDoc(doc(db, "Productos nacionales", productoAEliminar.id));
      setProductos((actuales) =>
        actuales.filter((producto) => producto.id !== productoAEliminar.id),
      );
      setProductoAEliminar(null);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Gestionar productos</h1>
      <FormularioProducto
        key={productoAEditar?.id ?? "nuevo"}
        productoAEditar={productoAEditar}
        onGuardar={guardarProducto}
        onCancelar={() => setProductoAEditar(null)}
      />
      {cargando && <p>Cargando productos...</p>}
      {error && <p role="alert">{error}</p>}

      {productos.map((producto) => (
        <article key={producto.id}>
          <h2>{producto.nombre}</h2>
          <p>
            Precio: ${producto.precio} · Stock: {producto.stock}
          </p>
          <button type="button" onClick={() => setProductoAEditar(producto)}>
            Editar
          </button>
          <button type="button" onClick={() => setProductoAEliminar(producto)}>
            Eliminar
          </button>
        </article>
      ))}
      {productoAEliminar && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirmar-eliminar"
        >
          <p id="confirmar-eliminar">¿Eliminar {productoAEliminar.nombre}?</p>
          <button type="button" onClick={() => setProductoAEliminar(null)}>
            Cancelar
          </button>
          <button type="button" onClick={confirmarEliminar}>
            Confirmar eliminación
          </button>
        </div>
      )}
    </section>
  );
}

export default Gestion;
