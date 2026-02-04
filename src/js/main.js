import '../css/style.css'
import { mostrarServicios } from './servicios.js'
import { cargarReservasDesdeStorage } from './reservas.js'

document.addEventListener('DOMContentLoaded', () => {
  mostrarServicios()
  cargarReservasDesdeStorage()
})
