// Layout1.jsx — ESTRUCTURA GENERAL DE LA PÁGINA
// Header, Navbar y Footer son ESTÁTICOS: siempre se ven.
// <Outlet/> que es lo que cambia dentro de la pagina 

import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import Header from '../components/Header.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useCarritoStore } from '../store/useCarritoStore.js';

function Layout() {
  const hayProductos = useCarritoStore((state) => state.productos.length > 0);

  useEffect(() => {
    document.title = hayProductos ? 'Evidencia Final usando useEffect' : 'FrutiValle';
  }, [hayProductos]);

  return (
    <div className="app">
      <Header />
      <Navbar />

      {/* Contenido que cambia según la URL */}
      <main className="contenido">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
