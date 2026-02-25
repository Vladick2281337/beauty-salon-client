<template>
  <header class="header">
    <div class="container">
      <router-link to="/" class="logo">Beauty Salon</router-link>
      <nav class="nav">
        <ul class="nav-list">
          <li><router-link to="/">Главная</router-link></li>
          <li><router-link to="/catalog">Услуги</router-link></li>
          <li><router-link to="/cabinet">Личный кабинет</router-link></li>
          <li><a href="#contacts">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>