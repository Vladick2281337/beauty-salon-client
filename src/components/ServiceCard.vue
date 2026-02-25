<template>
  <div class="service-card">
    <img :src="image" :alt="title">
    <h3>{{ title }}</h3>
    <p class="price">{{ price }} ₽</p>
    <router-link :to="'/service/' + id" class="btn-small">Подробнее</router-link>
  </div>
</template>

<script>
export default {
  name: 'ServiceCard',
  props: {
    id: [String, Number],
    image: String,
    title: String,
    price: [String, Number]
  }
}
</script>