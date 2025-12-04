<template>
  <div class="bg-white shadow-xl rounded-lg overflow-hidden">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
          <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
          <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
          <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Repartidor</th>
          <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <PedidoCard 
          v-for="pedido in pedidos" 
          :key="pedido.id" 
          :pedido="pedido"
        />
        <tr v-if="pedidos.length === 0">
          <td colspan="5" class="px-4 py-3 text-center text-gray-500">No hay pedidos activos para mostrar.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { usePedidoStore } from '@/stores/pedido';
import PedidoCard from './PedidoCard.vue';

const pedidoStore = usePedidoStore();
const pedidos = computed(() => pedidoStore.pedidosConRepartidor.filter(p => p.estado !== 'Entregado'));
</script>

