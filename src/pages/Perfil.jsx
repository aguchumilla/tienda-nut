import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

function Perfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleLogout() {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Mi perfil</h1>
      <p>Usuario: {user?.email ?? "No hay una sesión activa"}</p>
      {error && <p role="alert">{error}</p>}
      <button onClick={handleLogout}>Cerrar sesión</button>
    </section>
  );
}

export default Perfil;
