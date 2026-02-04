export const guardarReservas = (reservas) => {
  localStorage.setItem('reservas', JSON.stringify(reservas))
}

export const obtenerReservas = () => {
  const data = localStorage.getItem('reservas')
  return data ? JSON.parse(data) : []
}
