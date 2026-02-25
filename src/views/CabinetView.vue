<template>
  <div>
    <Header />
    <main class="container cabinet">
      <h1>Мои записи</h1>
      <div v-for="appointment in appointments" :key="appointment.id" class="appointment">
        <p><strong>{{ appointment.date }} {{ appointment.time }}</strong> - {{ appointment.service }}, мастер {{ appointment.master }}</p>
        <p>Статус: {{ appointment.status }}</p>
        <button 
          v-if="appointment.status === 'подтверждена'" 
          class="btn-small cancel" 
          @click="cancelAppointment(appointment.id)"
        >
          Отменить
        </button>
        <button v-else-if="appointment.status === 'выполнена'" class="btn-small disabled" disabled>Отменить нельзя</button>
        <button v-else-if="appointment.status === 'отменена'" class="btn-small cancel">Записаться снова</button>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import axios from 'axios'

export default {
  name: 'CabinetView',
  components: { Header, Footer },
  data() {
    return {
      appointments: []
    }
  },
  mounted() {
    this.fetchAppointments()
  },
  methods: {
    async fetchAppointments() {
      try {
        // Предположим, пользователь с ID = 1 (захардкожено)
        const userId = '67bcc8a1f1a2b3c4d5e6f7a1'
        const response = await axios.get(`/api/appointments?userId=${userId}`)
        this.appointments = response.data
      } catch (error) {
        console.error('Ошибка загрузки записей:', error)
      }
    },
    async cancelAppointment(id) {
      try {
        await axios.put(`/api/appointments/${id}`, { status: 'cancelled' })
        // обновить список после отмены
        this.fetchAppointments()
      } catch (error) {
        console.error('Ошибка при отмене:', error)
      }
    }
  }
}
</script>