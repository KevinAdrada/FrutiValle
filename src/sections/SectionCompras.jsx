
// SectionCompras.jsx — SECTION 2
// Para mostrar el carrito de compras

import { NavLink, Outlet } from 'react-router-dom';

import img from '../assets/img02.jpg'
import { useCarritoStore } from '../store/useCarritoStore.js';

function SectionCompras() {
  // Cantidad de productos DIFERENTES en el carrito
  const distintos = useCarritoStore((state) => state.productos.length);

  return (
    <section className="seccion">
      <img
        src={img}
        alt="Portada de compras con un carrito de mercado"
        className="seccion__banner"
      />

      <div className="pestanas">
        <NavLink to="/canasta" end className="pestanas__item">
          canasta ({distintos})
        </NavLink>
        <NavLink to="/canasta/pedido" className="pestanas__item">
          Pedido
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCompras;
