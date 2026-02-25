<template>
  <div>
    <Header />
    <main class="container">
      <h1>Наши услуги</h1>
      <div class="filters">
        <span>Фильтр по категории:</span>
        <router-link to="/catalog" class="filter-link">Все</router-link>
        <router-link to="/catalog?category=hair" class="filter-link">Стрижки</router-link>
        <router-link to="/catalog?category=nails" class="filter-link">Маникюр</router-link>
        <router-link to="/catalog?category=makeup" class="filter-link">Макияж</router-link>
      </div>
      <div class="services-grid">
        <ServiceCard
          v-for="service in filteredServices"
          :key="service.id"
          :id="service.id"
          :image="service.image"
          :title="service.title"
          :price="service.price"
        />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import ServiceCard from '@/components/ServiceCard.vue'
import axios from 'axios'

export default {
  name: 'CatalogView',
  components: { Header, Footer, ServiceCard },
  data() {
    return {
      services: [],
      loading: true
    }
  },
  computed: {
    filteredServices() {
      const category = this.$route.query.category
      if (!category || category === 'all') return this.services
      return this.services.filter(s => s.category === category) // здесь нужно сравнивать с categoryId, но для упрощения пока так
    }
  },
  mounted() {
    this.fetchServices()
  },
  methods: {
    async fetchServices() {
      this.loading = true
      try {
        const response = await axios.get('/api/services')
        this.services = response.data
      } catch (error) {
        console.error('Ошибка загрузки услуг:', error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>