// Archivo: src/App.jsx
// Propósito: Componente principal que integra los módulos de acceso (RF-001),
// catálogo de productos (RF-002), carrito de compras (RF-003) y emisora en vivo (RF-004, RF-005)
// para el proyecto Shop&Radio.

import React, { useState } from "react";
import "./App.css";
import {
  CATEGORIAS_INICIALES,
  PRODUCTOS_INICIALES,
  EMISORA_EN_VIVO,
  CANCIONES_LISTADO,
} from "./data/shopRadioData";
import AuthPanel from "./components/AuthPanel";
import RadioPlayer from "./components/RadioPlayer";
import ProductCatalog from "./components/ProductCatalog";
import ShoppingCart from "./components/ShoppingCart";

function App() {
  // Estado del usuario autenticado (RF-001)
  const [usuarioActivo, setUsuarioActivo] = useState(null);

  // Estado de productos disponibles para actualizar stock al comprar (RF-002 / RF-003)
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES);

  // Estado del carrito de compras (RF-003)
  const [carrito, setCarrito] = useState([]);

  // Agrega un producto al carrito y descuenta 1 unidad del stock disponible
  const handleAgregarAlCarrito = (productoSeleccionado) => {
    if (productoSeleccionado.stock <= 0) return;

    setProductos((prevProductos) =>
      prevProductos.map((prod) =>
        prod.id_producto === productoSeleccionado.id_producto
          ? { ...prod, stock: prod.stock - 1 }
          : prod
      )
    );

    setCarrito((prevCarrito) => {
      const itemExistente = prevCarrito.find(
        (item) => item.id_producto === productoSeleccionado.id_producto
      );

      if (itemExistente) {
        return prevCarrito.map((item) =>
          item.id_producto === productoSeleccionado.id_producto
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [
        ...prevCarrito,
        {
          id_producto: productoSeleccionado.id_producto,
          nombre_producto: productoSeleccionado.nombre_producto,
          precio: productoSeleccionado.precio,
          cantidad: 1,
        },
      ];
    });
  };

  // Cambia la cantidad de un producto dentro del carrito
  const handleCambiarCantidad = (idProducto, nuevaCantidad) => {
    const itemActual = carrito.find((item) => item.id_producto === idProducto);
    if (!itemActual) return;

    if (nuevaCantidad <= 0) {
      handleQuitarProducto(idProducto);
      return;
    }

    const diferencia = nuevaCantidad - itemActual.cantidad;
    const productoCatalogo = productos.find((p) => p.id_producto === idProducto);

    // Verifica que haya suficiente stock si se aumenta la cantidad
    if (diferencia > 0 && (!productoCatalogo || productoCatalogo.stock < diferencia)) {
      return;
    }

    setProductos((prevProductos) =>
      prevProductos.map((prod) =>
        prod.id_producto === idProducto
          ? { ...prod, stock: prod.stock - diferencia }
          : prod
      )
    );

    setCarrito((prevCarrito) =>
      prevCarrito.map((item) =>
        item.id_producto === idProducto
          ? { ...item, cantidad: nuevaCantidad }
          : item
      )
    );
  };

  // Elimina un producto del carrito y devuelve su cantidad al stock
  const handleQuitarProducto = (idProducto) => {
    const itemEliminado = carrito.find((item) => item.id_producto === idProducto);

    if (itemEliminado) {
      setProductos((prevProductos) =>
        prevProductos.map((prod) =>
          prod.id_producto === idProducto
            ? { ...prod, stock: prod.stock + itemEliminado.cantidad }
            : prod
        )
      );
    }

    setCarrito((prevCarrito) =>
      prevCarrito.filter((item) => item.id_producto !== idProducto)
    );
  };

  // Finaliza la orden limpiando el carrito
  const handleConfirmarOrden = (totalOrden) => {
    console.log("Orden confirmada por total:", totalOrden);
    setCarrito([]);
  };

  return (
    <main className="shop-radio-app">
      <header>
        <h1>Shop&Radio — Módulo Front-End</h1>
      </header>

      <AuthPanel
        usuarioActivo={usuarioActivo}
        onIniciarSesion={(datosUsuario) => setUsuarioActivo(datosUsuario)}
        onCerrarSesion={() => setUsuarioActivo(null)}
      />

      <RadioPlayer
        emisora={EMISORA_EN_VIVO}
        canciones={CANCIONES_LISTADO}
      />

      <ProductCatalog
        productos={productos}
        categorias={CATEGORIAS_INICIALES}
        onAgregarAlCarrito={handleAgregarAlCarrito}
      />

      <ShoppingCart
        itemsCarrito={carrito}
        onCambiarCantidad={handleCambiarCantidad}
        onQuitarProducto={handleQuitarProducto}
        onConfirmarOrden={handleConfirmarOrden}
      />
    </main>
  );
}

export default App;