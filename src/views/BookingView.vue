<template>
  <div>
    <Header />
    <main class="container booking-form">
      <h1>Заполните форму записи</h1>
      <form @submit.prevent="submitForm">
        <label for="name">Имя *</label>
        <input type="text" id="name" v-model="form.name" required>

        <label for="phone">Телефон *</label>
        <input type="tel" id="phone" v-model="form.phone" required>

        <label for="date">Дата *</label>
        <input type="date" id="date" v-model="form.date" required>

        <label for="time">Время *</label>
        <input type="time" id="time" v-model="form.time" required>

        <label for="master">Мастер (необязательно)</label>
        <select id="master" v-model="form.master">
          <option value="">Любой мастер</option>
          <option value="1">Анна</option>
          <option value="2">Елена</option>
          <option value="3">Мария</option>
        </select>

        <label for="comment">Комментарий</label>
        <textarea id="comment" v-model="form.comment" rows="3"></textarea>

        <button type="submit" class="btn">Подтвердить запись</button>
      </form>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

export default {
  name: 'BookingView',
  components: { Header, Footer },
  data() {
    return {
      form: {
        name: '',
        phone: '',
        date: '',
        time: '',
        master: '',
        comment: ''
      }
    }
  },
  methods: {
    submitForm() {
      alert('Запись отправлена! (в демо-режиме)')
      this.$router.push('/cabinet')
    }
  }
}
</script>