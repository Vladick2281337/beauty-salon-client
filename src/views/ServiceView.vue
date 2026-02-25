<template>
  <div>
    <Header />
    <main class="container service-detail">
      <div class="service-info" v-if="service">
        <img :src="service.image" :alt="service.title">
        <h1>{{ service.title }}</h1>
        <p class="price">{{ service.price }} ₽</p>
        <p class="duration">Длительность: {{ service.duration }}</p>
        <p class="description">{{ service.description }}</p>
        <h2>Выберите мастера</h2>
        <div class="masters">
          <label v-for="master in masters" :key="master.id">
            <input type="radio" :value="master.id" v-model="selectedMaster"> {{ master.name }} ★{{ master.rating }}
          </label>
        </div>
        <router-link :to="'/booking?service=' + service.id" class="btn">Записаться</router-link>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

export default {
  name: 'ServiceView',
  components: { Header, Footer },
  data() {
    return {
      selectedMaster: null,
      masters: [
        { id: 1, name: 'Анна (стилист)', rating: 4.8 },
        { id: 2, name: 'Елена (топ-стилист)', rating: 5.0 },
        { id: 3, name: 'Мария (визажист-стилист)', rating: 4.9 }
      ],
      services: {
        1: {
          id: 1,
          image: 'https://via.placeholder.com/600x400',
          title: 'Женская стрижка',
          price: 1500,
          duration: '60 мин',
          description: 'Профессиональная стрижка с мытьём головы и укладкой. Мастер подберёт форму стрижки под ваш тип волос и лица.'
        },
        2: {
          id: 2,
          image: 'https://via.placeholder.com/600x400',
          title: 'Маникюр комбинированный',
          price: 1200,
          duration: '45 мин',
          description: 'Комбинированный маникюр с покрытием гель-лаком.'
        },
        3: {
          id: 3,
          image: 'https://via.placeholder.com/600x400',
          title: 'Вечерний макияж',
          price: 2000,
          duration: '60 мин',
          description: 'Стойкий вечерний макияж с использованием профессиональной косметики.'
        }
      }
    }
  },
  computed: {
    service() {
      const id = this.$route.params.id
      return this.services[id] || null
    }
  }
}
</script>