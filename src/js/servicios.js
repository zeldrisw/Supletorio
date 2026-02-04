import servicios from "../data/servicios.json";
import { agregarReserva } from "./reservas.js";

const contenedor = document.getElementById("servicios");

export const mostrarServicios = () => {
  contenedor.innerHTML = "";

  servicios.forEach(servicio => {
    const card = document.createElement("div");
    card.className = "bg-white rounded shadow overflow-hidden";

    card.innerHTML = `
      <img 
        src="${servicio.imagen}" 
        alt="${servicio.nombre}"
        class="w-full h-40 object-cover"
      />

      <div class="p-4">
        <h3 class="font-bold text-lg">${servicio.nombre}</h3>
        <p class="text-sm text-gray-600">Categoría: ${servicio.categoria}</p>
        <p>Duración: ${servicio.duracion} min</p>
        <p>Cupos disponibles: ${servicio.cupos}</p>

        <button
          class="mt-3 w-full px-3 py-2 bg-indigo-600 text-white rounded disabled:bg-gray-400"
          ${servicio.cupos === 0 ? "disabled" : ""}
        >
          Reservar turno
        </button>
      </div>
    `;

    const boton = card.querySelector("button");
    boton.addEventListener("click", () => agregarReserva(servicio));

    contenedor.appendChild(card);
  });
};
