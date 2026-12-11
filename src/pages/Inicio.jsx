import { Helmet } from "react-helmet";

function Inicio() {
  return (
    <section style={{ textAlign: "center", padding: "2rem" }}>
      <Helmet>
        <title>Nut | Alimentos naturales</title>
        <meta
          name="description"
          content="Descubrí alimentos naturales y suplementos en Tienda Nut."
        />
      </Helmet>
      <h1>Bienvenidos a Nut</h1>
      <p>Alimentos saludables y suplementos</p>
    </section>
  );
}

export default Inicio;
