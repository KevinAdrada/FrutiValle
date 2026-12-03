
// Navbar.jsx — BARRA DE NAVEGACIÓN (componente estático)
// 4 botones que cambian de ruta usando el hook useNavigate.
//
// useLocation nos dice en qué URL estamos para marcar el botón
// activo con una clase CSS (estado visual "activo").


import { useNavigate, useLocation } from 'react-router-dom';

// Arreglo de configuración: así no repetimos 4 veces el mismo botón.

const BOTONES = [
  { texto: 'Inicio', icono: '🏠', ruta: '/', exacta: true },
  { texto: 'Vitrina', icono: '🛍️', ruta: '/catalogo', exacta: false },
  { texto: 'Mi canasta', icono: '🛒', ruta: '/canasta', exacta: true },
  { texto: 'Mi pedido', icono: '🧾', ruta: '/canasta/pedido', exacta: true },
];

function Navbar() {
  const navigate = useNavigate(); // función para cambiar de ruta
  const { pathname } = useLocation(); // URL actual, ej: "/vitrina"

// Decide si un botón debe verse como "activo"
//  - exacta: true  -> activo solo si la URL es exactamente esa ruta
//  - exacta: false -> activo también en sus sub-rutas (/vitrina/axios)
  const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

  return (
    <nav className="navbar" aria-label="Navegación principal">
      {BOTONES.map((boton) => (
        <button
          key={boton.ruta}
          type="button"
          // Clase base + clase de estado activo
          className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
          onClick={() => navigate(boton.ruta)}
        >
          <span aria-hidden="true">{boton.icono}</span> {boton.texto}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
