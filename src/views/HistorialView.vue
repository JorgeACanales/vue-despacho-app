<template>
  <div class="historial-view">
    <h1 class="text-3xl font-extrabold text-indigo-800 mb-6">Historial y Reportes (RF.DES.005)</h1>
    
    <div class="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 class="text-xl font-semibold mb-4 text-gray-700">Filtros de Reporte</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label for="fechaInicio" class="block text-sm font-medium text-gray-700">Fecha Inicio</label>
          <input type="date" id="fechaInicio" v-model="fechaInicio" class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
        </div>
        <div>
          <label for="fechaFin" class="block text-sm font-medium text-gray-700">Fecha Fin</label>
          <input type="date" id="fechaFin" v-model="fechaFin" class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
        </div>
        <div>
          <label for="repartidorFiltro" class="block text-sm font-medium text-gray-700">Repartidor</label>
          <select id="repartidorFiltro" v-model="repartidorFiltro" class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
            <option :value="null">-- Todos --</option>
            <option v-for="r in repartidorStore.repartidores" :key="r.id" :value="r.id">{{ r.nombre }}</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="bg-white shadow-xl rounded-lg overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Repartidor</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Entrega</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="pedido in pedidosFiltrados" :key="pedido.id" class="hover:bg-gray-50">
            <td class="px-4 py-3">{{ pedido.id }}</td>
            <td class="px-4 py-3">{{ pedido.cliente }}</td>
            <td class="px-4 py-3">{{ pedido.repartidor?.nombre || 'N/A' }}</td>
            <td class="px-4 py-3">{{ pedido.fechaEntrega }}</td>
          </tr>
          <tr v-if="pedidosFiltrados.length === 0">
             <td colspan="4" class="px-4 py-3 text-center text-gray-500">No se encontraron pedidos completados con los filtros aplicados.</td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Componente de Exportación (RF.DES.005) -->
    <ReporteExportador 
      :data="pedidosFiltrados" 
      fileName="Historial_Despacho"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { usePedidoStore } from '@/stores/pedido';
import { useRepartidorStore } from '@/stores/repartidor';
import ReporteExportador from '@/components/shared/ReporteExportador.vue';

const pedidoStore = usePedidoStore();
const repartidorStore = useRepartidorStore();

const fechaInicio = ref(null);
const fechaFin = ref(null);
const repartidorFiltro = ref(null);

const pedidosFiltrados = computed(() => {
  let filtered = pedidoStore.historialCompletado;
  
  // Filtrar por Repartidor
  if (repartidorFiltro.value !== null) {
    filtered = filtered.filter(p => p.repartidorId === repartidorFiltro.value);
  }
  
  // Filtrar por Rango de Fechas (Simulado con string)
  if (fechaInicio.value) {
    filtered = filtered.filter(p => p.fechaEntrega >= fechaInicio.value);
  }
  if (fechaFin.value) {
    filtered = filtered.filter(p => p.fechaEntrega <= fechaFin.value);
  }
  
  return filtered;
});
</script>


