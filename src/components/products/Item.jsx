import {Link} from 'react-router-dom'
import styled from "styled-components";

const BotonDetalle = styled(Link)`
  display: inline-block;
  padding: 8px 12px;
  background: #2e7d32;
  color: white;
  text-decoration: none;
  border-radius: 4px;

  &:hover {
    background: #256428;
  }

  &:focus-visible {
    outline: 3px solid #111;
    outline-offset: 2px;
  }
`;

function Item({producto} ) {
    //desestructuro las props del producto
    const {id, nombre, precio, imagen, categoria} = producto;

    return (
      <article className="producto-card">
        <img className="producto-imagen" src={imagen} alt={nombre} />
        <small style={{ color: "#666", textTransform: "uppercase" }}>
          {categoria}
        </small>
        <h3>{nombre}</h3>
        <p style={{ fontWeight: "bold", fontSize: "1.2rem" }}>${precio}</p>
        <BotonDetalle to={`/producto/${id}`}>Ver detalle</BotonDetalle>
        
      </article>
    );
}

export default Item;
