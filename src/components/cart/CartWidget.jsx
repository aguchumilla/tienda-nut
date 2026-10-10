import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; 

function CartWidget() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  return (
    <Link to="/carrito" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span style={{ fontSize: '1.4rem' }}>🛒</span>
      {totalItems > 0 && (
        <span style={{ 
          background: '#e53935', 
          color: 'white', 
          borderRadius: '50%', 
          padding: '2px 8px', 
          fontSize: '0.85rem',
          fontWeight: 'bold' 
        }}>
          {totalItems}
        </span>
      )}
    </Link>
  );
}

export default CartWidget;
