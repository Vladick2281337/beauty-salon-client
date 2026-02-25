import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CatalogView from '@/views/CatalogView.vue'
import ServiceView from '@/views/ServiceView.vue'
import BookingView from '@/views/BookingView.vue'
import CabinetView from '@/views/CabinetView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/catalog', name: 'catalog', component: CatalogView },
  { path: '/service/:id', name: 'service', component: ServiceView },
  { path: '/booking', name: 'booking', component: BookingView },
  { path: '/cabinet', name: 'cabinet', component: CabinetView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router