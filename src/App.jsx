import {Routes, Route} from 'react-router-dom'
import './App.css'
import Layout from './components/layout/Layout'
import Inicio from './pages/Inicio'
import ProductoPagina from './pages/ProductosPagina'
import DetallePagina from './pages/DetallePagina'
import CarritoPagina from './pages/CarritoPagina';

function App() {
  return (
      <Layout>
        <Routes>
          <Route path="/" element={<Inicio/>}/>
          <Route path="/productos" element={<ProductoPagina/>}/>
          <Route path="/producto/:id" element={<DetallePagina/>}/>
          <Route path="/carrito" element={<CarritoPagina/>}/>

        </Routes>
      </Layout>  
  )
}

export default App;