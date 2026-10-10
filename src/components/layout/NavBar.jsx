import { Link } from "react-router-dom";
import CartWidget from "../cart/CartWidget";

function NavBar(){
    return(
        <nav style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', margin: 0, padding: 0 }}>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/productos">Productos</Link></li>
                <li><Link to="/carrito">Carrito</Link></li>
            </ul>
            <CartWidget/>
        </nav>
    );
}

export default NavBar;