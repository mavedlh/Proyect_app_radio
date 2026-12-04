// Archivo: src/components/AuthPanel.jsx
// Propósito: Componente front-end para inicio de sesión y registro básico de usuarios
// de Shop&Radio (RF-001, alineado con las tablas USUARIOS y ROLES).

import React, { useState } from "react";

/**
 * Componente AuthPanel
 * @param {Object|null} usuarioActivo - Usuario actualmente autenticado o null
 * @param {Function} onIniciarSesion - Callback al iniciar sesión
 * @param {Function} onCerrarSesion - Callback al cerrar sesión
 */
function AuthPanel({ usuarioActivo, onIniciarSesion, onCerrarSesion }) {
  // Estados del formulario de acceso
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [rolSeleccionado, setRolSeleccionado] = useState("Cliente");
  const [errorFormulario, setErrorFormulario] = useState("");

  // Maneja el envío del formulario (evento onSubmit)
  const manejarEnvio = (evento) => {
    evento.preventDefault();

    if (!correo.trim() || !password.trim()) {
      setErrorFormulario("Completa el correo y la contraseña para continuar.");
      return;
    }

    setErrorFormulario("");
    onIniciarSesion({
      correo: correo.trim(),
      rol: rolSeleccionado,
    });
    setPassword("");
  };

  if (usuarioActivo) {
    return (
      <section className="auth-modulo" aria-label="Sesión de Usuario">
        <h2>Sesión activa</h2>
        <p>
          Usuario: <strong>{usuarioActivo.correo}</strong>
        </p>
        <p>
          Rol: <strong>{usuarioActivo.rol}</strong>
        </p>
        <button type="button" onClick={onCerrarSesion}>
          Cerrar sesión
        </button>
      </section>
    );
  }

  return (
    <section className="auth-modulo" aria-label="Acceso de Usuario">
      <h2>Iniciar sesión / Acceso</h2>

      {errorFormulario && <p className="mensaje-error">{errorFormulario}</p>}

      <form onSubmit={manejarEnvio}>
        <div>
          <label htmlFor="correo-usuario">Correo electrónico: </label>
          <input
            id="correo-usuario"
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="correo@ejemplo.com"
          />
        </div>

        <div>
          <label htmlFor="password-usuario">Contraseña: </label>
          <input
            id="password-usuario"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />
        </div>

        <div>
          <label htmlFor="rol-usuario">Rol: </label>
          <select
            id="rol-usuario"
            value={rolSeleccionado}
            onChange={(e) => setRolSeleccionado(e.target.value)}
          >
            <option value="Cliente">Cliente</option>
            <option value="Administrador">Administrador</option>
          </select>
        </div>

        <button type="submit">Ingresar</button>
      </form>
    </section>
  );
}

export default AuthPanel;