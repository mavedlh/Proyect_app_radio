// Archivo: src/components/RadioPlayer.jsx
// Propósito: Componente front-end para sintonizar la emisora en vivo (RF-004)
// y consultar el listado de canciones / pista al aire (RF-005).

import React, { useState } from "react";

/**
 * Componente RadioPlayer
 * @param {Object} emisora - Datos de la emisora en vivo (tabla EMISORAS_RADIO)
 * @param {Array} canciones - Listado de canciones disponibles o en programación
 */
function RadioPlayer({ emisora, canciones }) {
  // Estado que indica si el usuario está reproduciendo o pausando la emisora
  const [reproduciendo, setReproduciendo] = useState(false);

  // Estado que guarda la canción seleccionada o actualmente al aire
  const [cancionActiva, setCancionActiva] = useState(
    canciones.find((c) => c.al_aire) || canciones[0] || null
  );

  // Alterna entre reproducir y pausar la transmisión
  const manejarReproduccion = () => {
    setReproduciendo((estadoAnterior) => !estadoAnterior);
  };

  // Permite seleccionar una canción del listado para ver su detalle
  const seleccionarCancion = (cancion) => {
    setCancionActiva(cancion);
    setReproduciendo(true);
  };

  return (
    <section className="radio-modulo" aria-label="Reproductor de Emisora">
      <h2>{emisora.nombre_emisora}</h2>
      <p>
        Estado: <strong>{reproduciendo ? "Reproduciendo en vivo" : "En pausa"}</strong>
      </p>
      <p>
        Pista actual: <strong>{cancionActiva ? cancionActiva.titulo : emisora.cancion_actual}</strong>
      </p>

      {/* Evento onClick para iniciar o detener la reproducción */}
      <button type="button" onClick={manejarReproduccion}>
        {reproduciendo ? "Pausar emisora" : "Escuchar en vivo"}
      </button>

      <h3>Listado de canciones</h3>
      <ul>
        {canciones.map((cancion) => (
          <li key={cancion.id_cancion}>
            <span>
              {cancion.titulo} — {cancion.artista} ({cancion.duracion})
            </span>
            <button type="button" onClick={() => seleccionarCancion(cancion)}>
              Sintonizar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RadioPlayer;