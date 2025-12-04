import { defineStore } from 'pinia'

// Datos de prueba para simular repartidores y su ubicación (RF.DES.004)
const MOCK_REPARTIDORES = [
  { id: 1, nombre: 'Javier Pérez', disponible: true, lat: 19.4326, lng: -99.1332, color: 'text-red-500' }, // CDMX
  { id: 2, nombre: 'Ana García', disponible: true, lat: 19.3452, lng: -99.1764, color: 'text-blue-500' },
  { id: 3, nombre: 'Roberto Castro', disponible: false, lat: 19.4000, lng: -99.0000, color: 'text-green-500' }, // Fuera de servicio
]

export const useRepartidorStore = defineStore('repartidor', {
  state: () => ({
    repartidores: MOCK_REPARTIDORES,
    deposito: { lat: 19.45, lng: -99.15 } // Punto de Despacho (Depósito) para ruta (RF.DES.003)
  }),
  getters: {
    repartidoresDisponibles(state) {
      return state.repartidores.filter(r => r.disponible)
    }
  },
  actions: {
    // Simula el movimiento de los repartidores para el monitoreo (RF.DES.004)
    simularMovimiento() {
      this.repartidores.forEach(r => {
        if (r.disponible) {
          r.lat += (Math.random() - 0.5) * 0.005; // Movimiento aleatorio
          r.lng += (Math.random() - 0.5) * 0.005;
        }
      })
    }
  }
})

