import { defineStore } from 'pinia'
import { useRepartidorStore } from './repartidor'

// Datos de prueba para pedidos
const MOCK_PEDIDOS = [
  { id: 101, cliente: 'Tech Solutions Inc.', direccion: 'Calle 1, Col. Centro', estado: 'Pendiente', repartidorId: null, fechaEntrega: '2025-12-01', lat: 19.42, lng: -99.14 },
  { id: 102, cliente: 'Mega Market', direccion: 'Av. Industrial 45', estado: 'Asignado', repartidorId: 1, fechaEntrega: '2025-12-02', lat: 19.35, lng: -99.18 },
  { id: 103, cliente: 'Farmacia Luna', direccion: 'Eje Vial 200', estado: 'En Ruta', repartidorId: 2, fechaEntrega: '2025-12-02', lat: 19.40, lng: -99.10 },
  { id: 104, cliente: 'Oficina Central', direccion: 'Paseo de la Reforma 1', estado: 'Entregado', repartidorId: 1, fechaEntrega: '2025-12-01', lat: 19.42, lng: -99.12 },
  { id: 105, cliente: 'Casa Particular', direccion: 'Cerrada del Sol 12', estado: 'Pendiente', repartidorId: null, fechaEntrega: '2025-12-02', lat: 19.46, lng: -99.15 },
]

export const usePedidoStore = defineStore('pedido', {
  state: () => ({
    pedidos: MOCK_PEDIDOS,
  }),
  getters: {
    // Retorna todos los pedidos, enriquecidos con el nombre del repartidor (RF.DES.001)
    pedidosConRepartidor(state) {
      const repartidorStore = useRepartidorStore();
      return state.pedidos.map(p => ({
        ...p,
        repartidor: repartidorStore.repartidores.find(r => r.id === p.repartidorId)
      }));
    },
    // Filtra los pedidos completados para el historial (RF.DES.005)
    historialCompletado() {
      return this.pedidosConRepartidor.filter(p => p.estado === 'Entregado');
    },
    // Pedidos activos para el monitoreo
    pedidosActivos() {
      return this.pedidosConRepartidor.filter(p => p.estado !== 'Entregado' && p.estado !== 'Cancelado');
    }
  },
  actions: {
    // Asigna o reasigna un pedido a un repartidor (RF.DES.002)
    asignarRepartidor(pedidoId, repartidorId) {
      const index = this.pedidos.findIndex(p => p.id === pedidoId);
      if (index !== -1) {
        this.pedidos[index].repartidorId = repartidorId;
        // Si se asigna a alguien por primera vez, cambia el estado
        if (repartidorId !== null && this.pedidos[index].estado === 'Pendiente') {
            this.pedidos[index].estado = 'Asignado';
        }
      }
    },
    // Simula la actualización de estado por el repartidor (ej: de 'Asignado' a 'En Ruta')
    actualizarEstado(pedidoId, nuevoEstado) {
      const pedido = this.pedidos.find(p => p.id === pedidoId);
      if (pedido) {
        pedido.estado = nuevoEstado;
      }
    }
  }
})
