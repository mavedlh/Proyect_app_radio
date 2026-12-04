// Archivo: src/components/ShoppingCart.jsx
// Propósito: Componente front-end para gestionar el carrito de compras y simular
// el procesamiento de órdenes de Shop&Radio (RF-003, tablas ORDENES y DETALLE_ORDEN).

import React, { useState } from "react";

/**
 * Componente ShoppingCart
 * @param {Array} itemsCarrito - Productos agregados al carrito con su cantidad
 * @param {Function} onCambiarCantidad - Actualiza la cantidad de un producto
 * @param {Function} onQuitarProducto - Elimina un producto del carrito
 * @param {Function} onConfirmarOrden - Finaliza la orden y limpia el carrito
 */
function ShoppingCart({
  itemsCarrito,
  onCambiarCantidad,
  onQuitarProducto,
  onConfirmarOrden,
}) {
  // Estado para mostrar un mensaje de confirmación al generar una orden
  const [mensajeOrden, setMensajeOrden] = useState("");

  // Calcula el total acumulado de la orden (suma de precio * cantidad)
  const totalOrden = itemsCarrito.reduce(
    (acumulado, item) => acumulado + item.precio * item.cantidad,
    0
  );

  // Maneja el envío o confirmación del pedido
  const manejarConfirmar = () => {
    if (itemsCarrito.length === 0) return;
    onConfirmarOrden(totalOrden);
    setMensajeOrden("Orden registrada correctamente en el módulo de compras.");
  };

  return (
    <section className="carrito-modulo" aria-label="Carrito de Compras">
      <h2>Carrito de Compras</h2>

      {mensajeOrden && <p className="mensaje-confirmacion">{mensajeOrden}</p>}

      {itemsCarrito.length === 0 ? (
        <p>Tu carrito está vacío. Agrega productos desde el catálogo.</p>
      ) : (
        <div>
          <ul>
            {itemsCarrito.map((item) => {
              // Subtotal por ítem (alineado con DETALLE_ORDEN)
              const subtotal = item.precio * item.cantidad;

              return (
                <li key={item.id_producto}>
                  <span>
                    <strong>{item.nombre_producto}</strong> — $
                    {item.precio.toLocaleString("es-CO")} x {item.cantidad} ={" "}
                    <strong>${subtotal.toLocaleString("es-CO")}</strong>
                  </span>

                  {/* Controles de cantidad */}
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(item.id_producto, item.cantidad - 1)}
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(item.id_producto, item.cantidad + 1)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuitarProducto(item.id_producto)}
                  >
                    Quitar
                  </button>
                </li>
              );
            })}
          </ul>

          <p>
            Total de la orden: <strong>${totalOrden.toLocaleString("es-CO")}</strong>
          </p>

          {/* Evento onClick para confirmar la orden */}
          <button type="button" onClick={manejarConfirmar}>
            Confirmar orden
          </button>
        </div>
      )}
    </section>
  );
}

export default ShoppingCart;