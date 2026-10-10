import {Link} from 'react-router-dom'

function Item({producto} ) {
    //desestructuro las props del producto
    const {id, nombre, precio, imagen, categoria} = producto;

    return (
        <article className="producto-card" style={{border:'1px solid #ddd', borderRadius: '8px', padding: '16px', margin: '10px', maxWidth: '250px'}}>
            <img src={imagen} alt={nombre} style={{ width: '100%', borderRadius: '4px' }}/>
            <small style={{ color: '#666', textTransform: 'uppercase' }}>{categoria}</small>
            <h3>{nombre}</h3>
            <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>${precio}</p>
            <Link to={`/producto/${id}`} style={{ display: 'inline-block', padding: '8px 12px', background: '#2e7d32', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>
                Ver Detalle
            </Link>
        </article>
    )
}

export default Item;
