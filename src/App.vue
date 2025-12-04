<template>
  <div id="app" class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Barra de Navegación principal -->
    <nav class="bg-indigo-700 shadow-md p-4 text-white">
      <div class="container mx-auto flex justify-between items-center">
        <router-link to="/" class="text-2xl font-bold tracking-tight">
          MVC Reparto
        </router-link>
        <div class="space-x-4 flex">
          <router-link to="/" class="hover:bg-indigo-600 px-3 py-2 rounded-lg transition duration-150">Pedidos</router-link>
          <router-link to="/monitoreo" class="hover:bg-indigo-600 px-3 py-2 rounded-lg transition duration-150">Monitoreo</router-link>
          <router-link to="/historial" class="hover:bg-indigo-600 px-3 py-2 rounded-lg transition duration-150">Historial</router-link>
        </div>
      </div>
    </nav>

    <!-- Contenido de las vistas -->
    <main class="container mx-auto p-4 flex-grow">
      <router-view />
    </main>
    
    <footer class="bg-gray-200 p-4 text-center text-sm text-gray-600 mt-8">
      © 2025 Gestión de Despacho | Implementación VueJS
    </footer>
  </div>
</template>

<script setup>
// No necesita lógica adicional, solo enrutamiento
</script>


