import {  useState } from "react";

const formularioVacio = {
  nombre: "",
  precio: "",
  stock: "",
  categoria: "",
  descripcion: "",
  imagen: "",
};

function FormularioProducto({ productoAEditar, onGuardar, onCancelar }) {
  const [error, setError] = useState("");

  const [datos, setDatos] = useState(() => {
    if (!productoAEditar) return formularioVacio;

    return {
      nombre: productoAEditar.nombre ?? "",
      precio: productoAEditar.precio ?? "",
      stock: productoAEditar.stock ?? "",
      categoria: productoAEditar.categoria ?? "",
      descripcion: productoAEditar.descripcion ?? "",
      imagen: productoAEditar.imagen ?? "",
    };
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setDatos((actuales) => ({ ...actuales, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const precio = Number(datos.precio);
    const stock = Number(datos.stock);

    if (!datos.nombre.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }
    if (!Number.isFinite(precio) || precio <= 0) {
      setError("El precio debe ser mayor que cero.");
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError("El stock debe ser un número entero igual o mayor que cero.");
      return;
    }

    try {
      await onGuardar({
        ...datos,
        nombre: datos.nombre.trim(),
        precio,
        stock,
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{productoAEditar ? "Editar producto" : "Nuevo producto"}</h2>

      <label>
        Nombre
        <input
          name="nombre"
          value={datos.nombre}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Precio
        <input
          name="precio"
          type="number"
          value={datos.precio}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Stock
        <input
          name="stock"
          type="number"
          value={datos.stock}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Categoría
        <input
          name="categoria"
          value={datos.categoria}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Descripción
        <textarea
          name="descripcion"
          value={datos.descripcion}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        URL de imagen
        <input
          name="imagen"
          value={datos.imagen}
          onChange={handleChange}
          required
        />
      </label>

      {error && <p role="alert">{error}</p>}

      <button type="submit">
        {productoAEditar ? "Actualizar" : "Crear producto"}
      </button>

      {productoAEditar && (
        <button type="button" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}
    </form>
  );
}

export default FormularioProducto;
