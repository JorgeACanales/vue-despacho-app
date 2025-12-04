<template>
  <div class="p-4">
    <h3 class="text-lg font-semibold mb-3">Asignar Repartidor al Pedido #{{ pedidoId }}</h3>
    
    <select v-model="selectedRepartidorId" class="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
      <option :value="null">-- Seleccione un Repartidor --</option>
      <option v-for="r in repartidoresDisponibles" :key="r.id" :value="r.id">
        {{ r.nombre }}
      </option>
    </select>

    <div class="mt-4 flex justify-end space-x-2">
      <button 
        @click="confirmarAsignacion" 
        :disabled="!selectedRepartidorId"
        class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 transition"
      >
        Confirmar Asignación
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRepartidorStore } from '@/stores/repartidor';

const props = defineProps({
  pedidoId: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['asignar']);

const repartidorStore = useRepartidorStore();
const repartidoresDisponibles = computed(() => repartidorStore.repartidoresDisponibles);

const selectedRepartidorId = ref(null);

function confirmarAsignacion() {
  if (selectedRepartidorId.value !== null) {
    emit('asignar', selectedRepartidorId.value);
  }
}
</script>

