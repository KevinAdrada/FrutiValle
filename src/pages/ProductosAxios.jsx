
// ProductosAxios.jsx — CONSUMO DE API CON AXIOS
// Ruta: /catalogo/axios (hija de SectionCatalogo)
// API libre: DummyJSON -> https://dummyjson.com/products/category/groceries

import { useState, useEffect } from 'react';
import axios from 'axios';

import { apiDummy } from '../services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function ProductosAxios() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);

        const respuesta = await apiDummy.get('/products/category/groceries', {
          signal: controlador.signal,
        });

        const normalizados = respuesta.data.products
          .filter((p) => Array.isArray(p.tags) && p.tags.includes('fruits'))
          .map((p) => ({
            id: `dj-${p.id}`,
            titulo: p.title,
            precio: p.price,
            imagen: p.thumbnail,
            categoria: 'Frutas',
          }));

        setProductos(normalizados);
        setError(null);
      } catch (err) {
        // axios.isCancel detecta peticiones canceladas
        if (!axios.isCancel(err)) {
          setError('No se pudieron cargar los productos. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarProductos();

    // Limpieza: cancelamos la petición si el componente se desmonta
    return () => controlador.abort();
  }, []);

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          DummyJSON <span className="etiqueta etiqueta--axios">Axios</span>
        </h2>
      </div>

      {/* Render condicional con operadores ternarios */}
      {cargando ? (
        <div className="estado estado--cargando">
          <span className="spinner" aria-hidden="true"></span>
          Cargando productos con Axios...
        </div>
      ) : error ? (
        <div className="estado estado--error">⚠️ {error}</div>
      ) : (
        <div className="grilla">
          {productos.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>
              <button
                type="button"
                className="btn btn--primario"
                onClick={() => agregarProducto(producto)}
              >
                Agregar al carrito
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductosAxios;
