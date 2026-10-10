import { useEffect, useState } from "react";
import ItemList from "./ItemList";

function ItemListContainer() {
    // estados
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/data/productos.json')
        .then((respuesta) => {
            if (!respuesta.ok) {
                throw new Error('No se pudo cargar el catálogo');
            }
            return respuesta.json();
        })
        .then((data) => {
            setProductos(data);
        })
        .catch((err) => {
            setError(err.message);
        })
        .finally(() => {
            setCargando(false);
        });
    }, []); //el corchete hace que se haga una sola vez, cuando se carga

    //en este punto ya estan cargador los array
    if (cargando) {
        return <p>Cargando productos...</p>;
    }
    if (error) {
        return <p style={{color:"red"}}>Error: {error}</p>;
    }

    return (
        <section>
            <h2>Nuestro Catálogo</h2>
            <ItemList productos={productos}/>
        </section>
    )

}

export default ItemListContainer;