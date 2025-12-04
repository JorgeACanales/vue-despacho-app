<template>
  <div class="relative w-full h-[600px] bg-gray-200 border border-gray-300 rounded-lg shadow-lg overflow-hidden">
    <!-- Simulación del Mapa (Se usaría Leaflet/Mapbox aquí) -->
    <img src="[https://placehold.co/1000x600/b3c0fa/000000?text=Simulador+de+Mapa+Geolocalización](https://placehold.co/1000x600/b3c0fa/000000?text=Simulador+de+Mapa+Geolocalización)" alt="Mapa de monitoreo" class="w-full h-full object-cover"/>
    <div class="absolute inset-0 bg-black bg-opacity-10 pointer-events-none"></div>

    <!-- Indicadores de Ubicación (Marcadores de Repartidores) -->
    <div 
      v-for="r in repartidores" 
      :key="r.id" 
      :style="getMarkerStyle(r.lat, r.lng)"
      :class="['absolute p-2 rounded-full border-4 shadow-xl z-10 animate-pulse', r.color === 'text-red-500' ? 'bg-red-500 border-red-300' : 'bg-blue-500 border-blue-300']"
      title="Repartidor"
    >
      <span class="text-xs font-bold text-white whitespace-nowrap -mt-6 block">{{ r.nombre }}</span>
      <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" class="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8a1 1 0 10-2 0 1 1 0 002 0zm3 1a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd" />
        <path d="M10 2.5a.5.5 0 01.5.5v1.5a.5.5 0 01-1 0V3a.5.5 0 01.5-.5zM15.5 8.5a.5.5 0 000-1h-1.5a.5.5 0 000 1h1.5zM4.5 8.5a.5.5 0 000-1h1.5a.5.5 0 000 1H4.5zM10 17.5a.5.5 0 01-.5-.5v-1.5a.5.5 0 011 0v1.5a.5.5 0 01-.5.5z" />
      </svg>
    </div>

    <!-- Marcadores de Pedidos -->
    <div 
      v-for="p in pedidos" 
      :key="p.id" 
      :style="getMarkerStyle(p.lat, p.lng)"
      class="absolute w-4 h-4 rounded-full bg-yellow-500 border-2 border-yellow-800 shadow-lg z-0"
      :title="`Pedido #${p.id}: ${p.cliente}`"
    ></div>

    <!-- Punto de Despacho/Depósito -->
    <div 
      :style="getMarkerStyle(deposito.lat, deposito.lng)"
      class="absolute w-5 h-5 rounded-full bg-gray-800 border-2 border-white shadow-xl z-20"
      title="Despacho/Depósito"
    ></div>

    <!-- Botón para sugerir ruta (RF.DES.003) -->
    <button 
      @click="sugerirRuta" 
      class="absolute bottom-4 right-4 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-indigo-700 z-30 transition"
    >
      Sugerir Ruta Optimizada
    </button>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue';
import { useRepartidorStore } from '@/stores/repartidor';

const props = defineProps({
  repartidores: Array,
  pedidos: Array
});

const emit = defineEmits(['sugerirRuta']);

const repartidorStore = useRepartidorStore();
const deposito = computed(() => repartidorStore.deposito);

let intervalId;

onMounted(() => {
  // Simular movimiento cada 5 segundos (RF.DES.004)
  intervalId = setInterval(() => {
    repartidorStore.simularMovimiento();
  }, 5000);
});

onUnmounted(() => {
  clearInterval(intervalId);
});

// Convierte lat/lng simulados a posiciones CSS (Top, Left)
const MIN_LAT = 19.30;
const MAX_LAT = 19.50;
const MIN_LNG = -99.25;
const MAX_LNG = -99.00;

function getMarkerStyle(lat, lng) {
  // Normalizar latitud y longitud a un valor entre 0 y 1
  const normLat = (lat - MIN_LAT) / (MAX_LAT - MIN_LAT);
  const normLng = (lng - MIN_LNG) / (MAX_LNG - MIN_LNG);
  
  // Convertir a porcentajes (con ajuste para centrar el marcador)
  const top = 100 - (normLat * 100);
  const left = normLng * 100;

  return {
    top: `${top}%`,
    left: `${left}%`,
    transform: 'translate(-50%, -50%)'
  };
}

function sugerirRuta() {
  const destinos = props.pedidos.map(p => ({
    id: p.id,
    lat: p.lat,
    lng: p.lng
  }));
  
  // Emite el evento para que la vista lo maneje (Simulación de optimización)
  emit('sugerirRuta', deposito.value, destinos);
  alert('Simulación: Solicitando al servidor la ruta más corta desde el depósito...');
}
</script>

<style scoped>
/* Asegura que los marcadores de repartidores se muestren correctamente */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>

