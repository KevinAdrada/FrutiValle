
// Inicio.jsx — PÁGINA DE BIENVENIDA (ruta "/")
// Página estática con imágenes de las dos secciones.
// Usa useNavigate en los botones para ir a cada sección.

import { useNavigate } from 'react-router-dom';

import imgVitrina from '../assets/img01.jpg';
import imgCompras from '../assets/img02.jpg';

function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a FrutiValle</h2>
      <p className="inicio__texto">
        Explora nuestro catalogo de frutas traídos desde APIs libres, agrégalos a tu
        carrito y revisa el resumen de tu compra.
      </p>

      <div className="inicio__tarjetas">
        {/* Tarjeta de la Section 1 */}
        <article className="tarjeta-inicio">
          <img src={imgVitrina} alt="Vista previa del catálogo" />
          <h3>Vitrina</h3>
          <p>Productos con fetch (FakeStoreAPI) y con Axios (DummyJSON).</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
          >
            Ver vitrina
          </button>
        </article>

        {/* Tarjeta de la Section 2 */}
        <article className="tarjeta-inicio">
          <img src={imgCompras} alt="Vista previa del carrito" />
          <h3>Mis compras</h3>
          <p>Carrito global con Zustand: agregar, sumar, restar y eliminar.</p>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/canasta')}
          >
            Ir al carrito
          </button>
        </article>
      </div>
    </div>
  );
}

export default Inicio;
