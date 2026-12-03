
// SectionCatalogo.jsx — SECTION 1
// muestra los productos tanto de fetch y axios

import { NavLink, Outlet } from 'react-router-dom';

import img from '../assets/img04.jpg';

function SectionCatalogo() {
  return (
    <section className="seccion">
      {/* Imagen de la sección */}
      <img
        src={img}
        alt="Portada del catálogo con bolsas y cajas de compras"
        className="seccion__banner"
      />

      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Cargados con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Cargados con Axios
        </NavLink>
      </div>

      {/* Aquí aparece ProductosFetch o ProductosAxios */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
