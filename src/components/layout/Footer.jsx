import { useEffect, useState } from "react";
import TarjetaMiembro from "../team/TarjetaMiembro";


function Footer() {
    const [equipo, setEquipo] = useState([]);

    useEffect(() => {
            fetch('/data/nosotros.json')
            .then((respuesta) => respuesta.json())  //convierte el objeto a js
            .then((datos) => {
                setEquipo(datos);
            })  
            .catch((error) => console.error("Error al cargar el equipo: ", error));

        }, []); //al estar vacios los corchetes entonces se ejecuta una sola vez, apenas aparece

    return (
        <footer>
            <hr />
            <h3>Nuestro Equipo</h3>
            <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {/* En este punto el array equipo tiene los miembros, lo recorremos */}
                {equipo.map((miembro) => (
                    <TarjetaMiembro
                        key={miembro.id}
                        nombre={miembro.nombre}
                        rol={miembro.rol}
                        bio={miembro.bio}
                    />
                ))}
            </div>
            <p style={{ marginTop: '20px' }}>
                © 2026 Tienda Nut - Todos los derechos reservados.
            </p>
        </footer>
    )
}

export default Footer