// Archivo: src/data/shopRadioData.js
// Propósito: Centralizar los datos iniciales del módulo front-end de Shop&Radio,
// alineados con las entidades del modelo (CATEGORIAS, PRODUCTOS, EMISORAS_RADIO)
// y los requisitos funcionales (RF-002 a RF-005).

export const CATEGORIAS_INICIALES = [
  { id_categoria: 1, nombre_categoria: "Merchandising" },
  { id_categoria: 2, nombre_categoria: "Audio y Accesorios" },
];

export const PRODUCTOS_INICIALES = [
  {
    id_producto: 101,
    nombre_producto: "Camiseta Oficial Shop&Radio",
    precio: 45000,
    stock: 15,
    id_categoria: 1,
    categoria_nombre: "Merchandising",
  },
  {
    id_producto: 102,
    nombre_producto: "Audífonos Studio Monitor",
    precio: 120000,
    stock: 8,
    id_categoria: 2,
    categoria_nombre: "Audio y Accesorios",
  },
  {
    id_producto: 103,
    nombre_producto: "Vaso Térmico Emisora En Vivo",
    precio: 32000,
    stock: 20,
    id_categoria: 1,
    categoria_nombre: "Merchandising",
  },
];

export const EMISORA_EN_VIVO = {
  id_emisora: 1,
  nombre_emisora: "Shop&Radio FM",
  url_stream: "https://ejemplo-stream.local/live",
  cancion_actual: "Frecuencia Urbana - Sesión en Vivo",
  en_vivo: true,
};

export const CANCIONES_LISTADO = [
  {
    id_cancion: 1,
    titulo: "Frecuencia Urbana - Sesión en Vivo",
    artista: "Artista Invitado",
    duracion: "03:45",
    al_aire: true,
  },
  {
    id_cancion: 2,
    titulo: "Ritmo de Tarde",
    artista: "Colectivo Sonoro",
    duracion: "04:10",
    al_aire: false,
  },
  {
    id_cancion: 3,
    titulo: "Noche de Cabina",
    artista: "DJ Residente",
    duracion: "03:20",
    al_aire: false,
  },
];