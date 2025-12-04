import { createRouter, createWebHistory } from 'vue-router'
import PedidosView from '../views/PedidosView.vue'
import MonitoreoView from '../views/MonitoreoView.vue'
import HistorialView from '../views/HistorialView.vue'

const router = createRouter({
  // Usa createWebHistory para rutas limpias (necesita configuración de servidor, pero es estándar en Vue)
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Pedidos',
      component: PedidosView,
      meta: { title: 'Gestión de Pedidos' }
    },
    {
      path: '/monitoreo',
      name: 'Monitoreo',
      component: MonitoreoView,
      meta: { title: 'Monitoreo en Tiempo Real' }
    },
    {
      path: '/historial',
      name: 'Historial',
      component: HistorialView,
      meta: { title: 'Historial y Reportes' }
    }
  ]
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Sistema de Despacho'
  next()
})

export default router

