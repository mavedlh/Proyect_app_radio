// Archivo: src/components/ProductCatalog.jsx
// Propósito: Componente front-end para mostrar el catálogo de productos de Shop&Radio (RF-002)
// y permitir agregar artículos al carrito de compras (RF-003).

import React, { useState } from "react";

/**
 * Componente ProductCatalog
 * @param {Array} productos - Lista de productos (alineada con la tabla PRODUCTOS)
 * @param {Array} categorias - Lista de categorías (alineada con la tabla CATEGORIAS)
 * @param {Function} onAgregarAlCarrito - Función para enviar un producto al carrito
 */
function ProductCatalog({ productos, categorias, onAgregarAlCarrito }) {
  // Estado para filtrar por categoría (0 significa "Todas")
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(0);

  // Maneja el cambio del selector de categoría (evento onChange)
  const manejarCambioCategoria = (evento) => {
    setCategoriaSeleccionada(Number(evento.target.value));
  };

  // Filtra los productos según la categoría elegida
  const productosFiltrados =
    categoriaSeleccionada === 0
      ? productos
      : productos.filter((prod) => prod.id_categoria === categoriaSeleccionada);

  return (
    <section className="catalogo-modulo" aria-label="Catálogo de Productos">
      <h2>Catálogo Shop&Radio</h2>

      {/* Filtro por categoría */}
      <label htmlFor="filtro-categoria">Filtrar por categoría: </label>
      <select
        id="filtro-categoria"
        value={categoriaSeleccionada}
        onChange={manejarCambioCategoria}
      >
        <option value={0}>Todas las categorías</option>
        {categorias.map((cat) => (
          <option key={cat.id_categoria} value={cat.id_categoria}>
            {cat.nombre_categoria}
          </option>
        ))}
      </select>

      {/* Listado de productos */}
      <div className="lista-productos">
        {productosFiltrados.map((producto) => (
          <article key={producto.id_producto} className="tarjeta-producto">
            <h3>{producto.nombre_producto}</h3>
            <p>Categoría: {producto.categoria_nombre}</p>
            <p>
              Precio: <strong>${producto.precio.toLocaleString("es-CO")}</strong>
            </p>
            <p>Disponibles: {producto.stock}</p>

            {/* Evento onClick para agregar al carrito */}
            <button
              type="button"
              disabled={producto.stock <= 0}
              onClick={() => onAgregarAlCarrito(producto)}
            >
              {producto.stock > 0 ? "Agregar al carrito" : "Agotado"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductCatalog;