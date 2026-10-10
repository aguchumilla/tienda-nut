
function TarjetaMiembro({nombre,rol, bio}) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px', margin: '5px' }}>
            <h4>{nombre}</h4>
            <p><strong>Rol:</strong>{rol}</p>
            <p>{bio}</p>
        </div>
    )
}

export default TarjetaMiembro;