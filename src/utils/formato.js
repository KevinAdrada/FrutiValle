
// formato.js — FUNCIONES DE AYUDA
// Las APIs de prueba devuelven precios en dólares (USD).


const formateador = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'USD',
});

export const formatearPrecio = (valor) => formateador.format(valor);
