import {Routes, Route} from 'react-router-dom'
import './App.css'
import Layout from './components/layout/Layout'
import Inicio from './pages/Inicio'
import ProductoPagina from './pages/ProductosPagina'
import DetallePagina from './pages/DetallePagina'
import CarritoPagina from './pages/CarritoPagina';
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Perfil from "./pages/Perfil";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Gestion from "./pages/Gestion";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<ProductoPagina />} />
          <Route path="/producto/:id" element={<DetallePagina />} />
          <Route path="/carrito" element={<CarritoPagina />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>}/>
          <Route path="/gestion" element={<ProtectedRoute rolesPermitidos={['admin']}><Gestion /></ProtectedRoute>}/>
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
}

export default App;