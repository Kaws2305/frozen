// Snowfall.jsx

import React, { useEffect, useState } from 'react';
import '../style/Snowfall.css';

export function Snowfall() {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    const numberOfFlakes = 100; // Cantidad de copos de nieve
    const newFlakes = [];

    // Crear copos de nieve con posiciones y velocidades aleatorias
    for (let i = 0; i < numberOfFlakes; i++) {
      newFlakes.push({
        id: i,
        left: Math.random() * window.innerWidth, // Posición horizontal aleatoria
        animationDuration: `${Math.random() * 3 + 3}s`, // Duración aleatoria para la caída
        animationDelay: `${Math.random() * 5}s`, // Retraso aleatorio antes de empezar
        size: `${Math.random() * 2 + 8}px`, // Tamaño aleatorio de los copos (entre 10px y 20px)
      });
    }

    setFlakes(newFlakes);
  }, []);

  return (
    <div className="snowfall">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}px`,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            width: flake.size,  // Tamaño aleatorio de cada copo
            height: flake.size, // Tamaño aleatorio de cada copo
          }}
        ></div>
      ))}
    </div>
  );
}
