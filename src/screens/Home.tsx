// Home.tsx (renombrado y con import de React)
import React from "react";

export default function Home() {
  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h2 className="text-6xl font-bold mb-4">
          <span className="text-cyan-400">Hola,</span>
        </h2>
        <h2 className="text-6xl font-bold mb-4">
          <span className="text-cyan-400">Soy Juan Manuel,</span>
        </h2>
        <h2 className="text-6xl font-bold">
          <span className="text-cyan-400">Desarrollador </span>
          <span className="text-white">Web.</span>
        </h2>
      </div>
      <p className="text-gray-400 text-xl mb-12">Front End Developer / UI-UX Designer</p>
    </div>
  );
}