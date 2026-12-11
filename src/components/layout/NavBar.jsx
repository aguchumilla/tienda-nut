import { useState } from "react";
import { Link } from "react-router-dom";
import CartWidget from "../cart/CartWidget";
import { useAuth } from "../../context/useAuth.js";
import { useSearch } from "../../context/useSearch.js";

function NavBar() {
  const { user, loading, logout } = useAuth();
  const { busqueda, setBusqueda } = useSearch();
  const [error, setError] = useState("");

  async function handleLogout() {
    try {
      await logout();
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/productos">Productos</Link>
        </li>
        <li>
          <Link to="/carrito">Carrito</Link>
        </li>

        {!loading &&
          (user ? (
            <>
              <li>
                <Link to="/perfil">Mi perfil</Link>
              </li>
              <li>
                <button type="button" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login">Ingresar</Link>
              </li>
              <li>
                <Link to="/registro">Registrarme</Link>
              </li>
            </>
          ))}
      </ul>

      <input
        type="search"
        placeholder="Buscar productos..."
        aria-label="Buscar productos"
        value={busqueda}
        onChange={(event) => setBusqueda(event.target.value)}
      />

      <CartWidget />
      {error && <p role="alert">{error}</p>}
    </nav>
  );
}

export default NavBar;
