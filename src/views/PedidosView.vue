<template>
  <div class="pedidos-view">
    <h1 class="text-3xl font-extrabold text-indigo-800 mb-6">Gestión y Asignación de Pedidos (RF.DES.001, 002)</h1>
    
    <PedidoLista />

    <p class="mt-8 text-sm text-gray-600">
      Nota: Los pedidos en estado 'Entregado' no se muestran aquí, solo en la vista de Historial.
    </p>
  </div>
</template>

<script setup>
import PedidoLista from '@/components/pedidos/PedidoLista.vue';
// Esta vista solo orquesta el componente de lista
</script>


