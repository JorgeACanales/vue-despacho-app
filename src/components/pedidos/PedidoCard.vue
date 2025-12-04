<template>
  <tr :class="['border-b hover:bg-gray-100 transition duration-150', getStatusClass(pedido.estado)]">
    <td class="px-4 py-3 font-medium text-gray-900">{{ pedido.id }}</td>
    <td class="px-4 py-3">{{ pedido.cliente }}</td>
    <td class="px-4 py-3">
      <span :class="['px-3 py-1 text-xs font-semibold rounded-full', getStatusBadgeClass(pedido.estado)]">
        {{ pedido.estado }}
      </span>
    </td>
    <td class="px-4 py-3">
      {{ pedido.repartidor?.nombre || 'Sin asignar' }}
    </td>
    <td class="px-4 py-3 text-right space-x-2">
      <button 
        @click="showAsignacionModal = true"
        class="text-sm px-3 py-1 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition"
      >
        Asignar (RF.DES.002)
      </button>
      <button 
        v-if="pedido.estado === 'Asignado'"
        @click="cambiarEstado('En Ruta')"
        class="text-sm px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
      >
        A En Ruta
      </button>
      <button 
        v-if="pedido.estado === 'En Ruta'"
        @click="cambiarEstado('Entregado')"
        class="text-sm px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
      >
        A Entregado
      </button>
    </td>
  </tr>

  <!-- Modal simplificado para asignación (RF.DES.002) -->
  <div v-if="showAsignacionModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-2xl w-full max-w-sm">
      <RepartidorSelector 
        :pedidoId="pedido.id" 
        @asignar="handleAsignar" 
      />
      <button @click="showAsignacionModal = false" class="mt-4 text-sm text-gray-500 hover:text-gray-700">Cerrar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { usePedidoStore } from '@/stores/pedido';
import RepartidorSelector from '@/components/repartidores/RepartidorSelector.vue';

const props = defineProps({
  pedido: Object
});

const pedidoStore = usePedidoStore();
const showAsignacionModal = ref(false);

function getStatusBadgeClass(status) {
  switch (status) {
    case 'Entregado': return 'bg-green-100 text-green-800';
    case 'En Ruta': return 'bg-blue-100 text-blue-800';
    case 'Asignado': return 'bg-yellow-100 text-yellow-800';
    case 'Pendiente': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

function getStatusClass(status) {
    if (status === 'Entregado') return 'opacity-60';
    return '';
}

function handleAsignar(repartidorId) {
  pedidoStore.asignarRepartidor(props.pedido.id, repartidorId);
  showAsignacionModal.value = false;
  alert(`Pedido #${props.pedido.id} asignado a ${pedidoStore.repartidores.find(r => r.id === repartidorId)?.nombre}`);
}

function cambiarEstado(nuevoEstado) {
    pedidoStore.actualizarEstado(props.pedido.id, nuevoEstado);
    alert(`Estado de Pedido #${props.pedido.id} actualizado a ${nuevoEstado}`);
}
</script>


