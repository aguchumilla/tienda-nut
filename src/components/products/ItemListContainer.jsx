import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import { useSearch } from "../../context/useSearch.js";
import ItemList from "./ItemList";

const PRODUCTOS_POR_PAGINA = 4;
const COLECCION = "Productos nacionales";

function convertirDocumentos(documentos) {
  return documentos.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
}

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [productosPrimeraPagina, setProductosPrimeraPagina] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [cargandoMas, setCargandoMas] = useState(false);
  const [error, setError] = useState("");
  const [ultimoVisible, setUltimoVisible] = useState(null);
  const [ultimoPrimeraPagina, setUltimoPrimeraPagina] = useState(null);
  const [hayMas, setHayMas] = useState(false);
  const { busqueda } = useSearch();

  useEffect(() => {
    let activo = true;

    async function cargarPrimeraPagina() {
      try {
        const consulta = query(
          collection(db, COLECCION),
          orderBy("nombre"),
          limit(PRODUCTOS_POR_PAGINA),
        );
        const respuesta = await getDocs(consulta);

        if (!activo) return;

        const datos = convertirDocumentos(respuesta.docs);
        const ultimo = respuesta.docs[respuesta.docs.length - 1] ?? null;

        setProductos(datos);
        setProductosPrimeraPagina(datos);
        setUltimoVisible(ultimo);
        setUltimoPrimeraPagina(ultimo);
        setHayMas(respuesta.docs.length === PRODUCTOS_POR_PAGINA);
      } catch (err) {
        if (activo) setError(err.message);
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarPrimeraPagina();

    return () => {
      activo = false;
    };
  }, []);

  async function cargarMas() {
    if (!ultimoVisible || !hayMas || cargandoMas) return;

    setCargandoMas(true);
    setError("");

    try {
      const consulta = query(
        collection(db, COLECCION),
        orderBy("nombre"),
        startAfter(ultimoVisible),
        limit(PRODUCTOS_POR_PAGINA),
      );
      const respuesta = await getDocs(consulta);
      const nuevos = convertirDocumentos(respuesta.docs);

      setProductos((actuales) => [...actuales, ...nuevos]);

      if (respuesta.docs.length > 0) {
        setUltimoVisible(respuesta.docs[respuesta.docs.length - 1]);
      }

      setHayMas(respuesta.docs.length === PRODUCTOS_POR_PAGINA);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargandoMas(false);
    }
  }

  function verMenos() {
    setProductos(productosPrimeraPagina);
    setUltimoVisible(ultimoPrimeraPagina);
    setHayMas(productosPrimeraPagina.length === PRODUCTOS_POR_PAGINA);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (cargando) return <p>Cargando productos...</p>;

  const textoBusqueda = busqueda.trim().toLowerCase();
  const productosFiltrados = productos.filter((producto) =>
    (producto.nombre || "").toLowerCase().includes(textoBusqueda),
  );

  return (
    <section>
      <h2>Nuestro catálogo</h2>

      {error && <p role="alert">Error: {error}</p>}

      {productosFiltrados.length > 0 ? (
        <ItemList productos={productosFiltrados} />
      ) : (
        <p>No se encontraron productos entre los cargados.</p>
      )}

      {hayMas && (
        <button type="button" onClick={cargarMas} disabled={cargandoMas}>
          {cargandoMas ? "Cargando..." : "Cargar más"}
        </button>
      )}

      {productos.length > productosPrimeraPagina.length && (
        <button type="button" onClick={verMenos}>
          Ver menos
        </button>
      )}
    </section>
  );
}

export default ItemListContainer;
