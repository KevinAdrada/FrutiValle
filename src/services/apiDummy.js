
// apiDummy.js — INSTANCIA DE AXIOS
//para usar la api de dummy y generar error si tarda mucho en cargar (+10s)
import axios from 'axios';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});
