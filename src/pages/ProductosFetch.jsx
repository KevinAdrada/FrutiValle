// ProductosFetch.jsx — CONSUMO DE API CON FETCH
// Ruta: /catalogo (index de SectionCatalogo)
// API libre: DummyJSON -> https://dummyjson.com/products/category/groceries


import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const URL_FRUTAS = 'https://dummyjson.com/products/category/groceries';

function ProductosFetch() {

  const [productos, setProductos] = useState([]); // datos de la API
  const [cargando, setCargando] = useState(true); // ¿está cargando?
  const [error, setError] = useState(null); // mensaje de error
  const [busqueda, setBusqueda] = useState(''); // texto del buscador

  const agregarProducto = useCarritoStore((state) => state.agregarProducto);


  useEffect(() => {
    // AbortController permite CANCELAR la petición si el usuario cambia de página antes de que lleguen los datos.
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);

        // 1. Hacemos la petición
        const respuesta = await fetch(URL_FRUTAS, {
          signal: controlador.signal,
        });

        // 2. fetch NO lanza error con 404/500: hay que revisarlo a mano
        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`);
        }

        // 3. Convertimos el cuerpo de la respuesta a JSON
        const datos = await respuesta.json();

        // 4. Filtramos frutas y normalizamos los nombres de la API.
        const normalizados = datos.products
          .filter((p) => Array.isArray(p.tags) && p.tags.includes('fruits'))
          .map((p) => ({
            id: `fs-${p.id}`,
            titulo: p.title,
            precio: p.price,
            imagen: p.thumbnail,
            categoria: 'Frutas',
          }));

        setProductos(normalizados);
        setError(null);
      } catch (err) {
        // Si fue una cancelación, no es un error real
        if (err.name !== 'AbortError') {
          setError('No se pudieron cargar los productos. ' + err.message);
        }
      } finally {
        // Solo apagamos el "cargando" si la petición no fue cancelada
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarProductos();

    // FUNCIÓN DE LIMPIEZA: se ejecuta al desmontar el componente
    return () => controlador.abort();
  }, []);

  // No necesita otro estado: se calcula en cada render.
  const productosFiltrados = productos.filter((p) =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (cargando) {
    return (
      <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando productos con fetch...
      </div>
    );
  }

  if (error) {
    return <div className="estado estado--error">⚠️ {error}</div>;
  }

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          DummyJSON <span className="etiqueta">fetch</span>
        </h2>

        {/* Input CONTROLADO: su valor vive en el estado "busqueda" */}
        <input
          type="search"
          className="buscador"
          placeholder="Buscar fruta..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="estado">No hay productos que coincidan con "{busqueda}".</p>
      ) : (
        <div className="grilla">
          {/* Pintamos cada producto directamente aquí (sin props) */}
          {productosFiltrados.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>

              {/* Acción de Zustand: agregar al carrito global */}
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

export default ProductosFetch;
