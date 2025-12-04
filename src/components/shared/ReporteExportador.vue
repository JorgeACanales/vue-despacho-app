<template>
  <button 
    @click="exportarCSV" 
    :disabled="data.length === 0"
    class="mt-4 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 disabled:bg-gray-400 transition"
  >
    <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" class="h-5 w-5 inline mr-2" viewBox="0 0 20 20" fill="currentColor">
      <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm4.707-8.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 11H13a1 1 0 100-2H6.414l1.293-1.293z" clip-rule="evenodd" />
    </svg>
    Exportar a CSV ({{ data.length }} registros)
  </button>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  fileName: {
    type: String,
    default: 'reporte'
  }
});

const headers = computed(() => {
  if (props.data.length === 0) return [];
  // Usa las claves del primer objeto para los encabezados
  return Object.keys(props.data[0]);
});

function exportarCSV() {
  if (props.data.length === 0) return;

  let csvContent = "data:text/csv;charset=utf-8,";
  
  // 1. Encabezados (ajustados para ser más legibles)
  const headerRow = ['ID', 'Cliente', 'Dirección', 'Estado', 'Repartidor', 'Fecha Entrega'];
  csvContent += headerRow.join(";") + "\n";
  
  // 2. Filas de datos
  props.data.forEach(item => {
    const row = [
      item.id,
      item.cliente,
      item.direccion.replace(/,/g, ''), // Quitar comas para evitar problemas con CSV
      item.estado,
      item.repartidor?.nombre || 'Sin Asignar',
      item.fechaEntrega
    ];
    csvContent += row.join(";") + "\n";
  });

  // 3. Descarga
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `${props.fileName}_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  alert('Reporte CSV generado con éxito.');
}
</script>


