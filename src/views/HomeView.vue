<template>
  <div>
    <Header />
    <section class="hero">
      <div class="container">
        <h1>Добро пожаловать в салон красоты</h1>
        <p>Профессиональный уход и стиль</p>
        <router-link to="/booking" class="btn">Записаться онлайн</router-link>
      </div>
    </section>

    <section class="categories">
      <div class="container">
        <h2>Категории услуг</h2>
        <div class="categories-grid">
          <CategoryCard categoryId="hair" title="Стрижки и укладки" />
          <CategoryCard categoryId="nails" title="Маникюр и педикюр" />
          <CategoryCard categoryId="makeup" title="Макияж" />
          <CategoryCard categoryId="cosmetology" title="Косметология" />
        </div>
      </div>
    </section>

    <section class="popular">
      <div class="container">
        <h2>Популярные услуги</h2>
        <div class="services-grid">
          <ServiceCard
            v-for="service in popularServices"
            :key="service.id"
            :id="service.id"
            :image="service.image"
            :title="service.title"
            :price="service.price"
          />
        </div>
      </div>
    </section>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import CategoryCard from '@/components/CategoryCard.vue'
import ServiceCard from '@/components/ServiceCard.vue'

export default {
  name: 'HomeView',
  components: { Header, Footer, CategoryCard, ServiceCard },
  data() {
    return {
      popularServices: [
        { id: 1, image: 'https://via.placeholder.com/300x200', title: 'Женская стрижка', price: 1500 },
        { id: 2, image: 'https://via.placeholder.com/300x200', title: 'Маникюр комбинированный', price: 1200 },
        { id: 3, image: 'https://via.placeholder.com/300x200', title: 'Вечерний макияж', price: 2000 }
      ]
    }
  }
}
</script>