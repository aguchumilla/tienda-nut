function TarjetaMiembro({ nombre, rol, bio, imagen }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        margin: "5px",
        textAlign: "center",
      }}
    >
      <img
        src={imagen}
        alt={nombre}
        style={{
          width: "120px",
          height: "120px",
          objectFit: "cover",
          borderRadius: "50%",
        }}
      />
      <h4>{nombre}</h4>
      <p>
        <strong>Rol:</strong> {rol}
      </p>
      <p>{bio}</p>
    </div>
  );
}

export default TarjetaMiembro;
