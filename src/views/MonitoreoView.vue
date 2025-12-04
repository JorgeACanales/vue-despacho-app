<template>
  <div class="monitoreo-view">
    <h1 class="text-3xl font-extrabold text-indigo-800 mb-6">Monitoreo y Ruteo en Tiempo Real (RF.DES.003, 004)</h1>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
      <div class="lg:col-span-3">
        <h2 class="text-xl font-semibold mb-3 text-gray-700">Ubicación de Repartidores y Pedidos</h2>
        <MapaMonitor 
          :repartidores="repartidorStore.repartidores" 
          :pedidos="pedidoStore.pedidosActivos"
          @sugerir-ruta="handleSugerirRuta"
        />
      </div>

      <div class="lg:col-span-1 bg-white p-4 rounded-lg shadow-md">
        <h2 class="text-xl font-semibold mb-4 text-gray-700">Estado del Sistema</h2>
        <div class="space-y-3">
          <p class="text-sm font-medium">Repartidores Activos: <span class="text-indigo-600 font-bold">{{ repartidorStore.repartidoresDisponibles.length }}</span></p>
          <p class="text-sm font-medium">Pedidos Activos: <span class="text-indigo-600 font-bold">{{ pedidoStore.pedidosActivos.length }}</span></p>
          <p class="text-sm font-medium border-t pt-3">Simulación de Ruta:</p>
          <div v-if="rutaSugerida">
            <p class="text-sm text-green-600 font-bold">Ruta Calculada con Éxito!</p>
            <p class="text-xs text-gray-500">Distancia Total: {{ rutaSugerida.distancia }} km</p>
            <p class="text-xs text-gray-500">Tiempo Estimado: {{ rutaSugerida.tiempo }} min</p>
          </div>
          <div v-else>
            <p class="text-xs text-red-500">Presione 'Sugerir Ruta' para calcular optimización.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRepartidorStore } from '@/stores/repartidor';
import { usePedidoStore } from '@/stores/pedido';
import MapaMonitor from '@/components/shared/MapaMonitor.vue';

const repartidorStore = useRepartidorStore();
const pedidoStore = usePedidoStore();

const rutaSugerida = ref(null);

function handleSugerirRuta(deposito, destinos) {
  // Simulación del cálculo de ruta optimizada (RF.DES.003)
  console.log('Destinos a optimizar:', destinos);
  
  // Mockeamos la respuesta del servidor de ruteo
  rutaSugerida.value = {
    distancia: 21.8,
    tiempo: 55,
    // En una app real, esta lista contendría el orden optimizado de los pedidos
    pedidosOptimizados: destinos.map(d => d.id).sort(() => Math.random() - 0.5) 
  };
}
</script>

