<template>
  <router-link :to="'/catalog?category=' + categoryId" class="category-card">
    <h3>{{ title }}</h3>
  </router-link>
</template>

<script>
export default {
  name: 'CategoryCard',
  props: {
    categoryId: String,
    title: String
  }
}
</script>