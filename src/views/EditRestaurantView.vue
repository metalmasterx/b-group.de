<template>
  <RestaurantForm v-if="restaurant" :initial="restaurant" :is-edit="true" />
  <div class="container" v-else>
    <p style="color:var(--muted)">Restaurant not found.</p>
    <router-link to="/" class="btn btn-ghost" style="margin-top:1rem">← Back</router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getRestaurant } from '../store.js'
import RestaurantForm from '../components/RestaurantForm.vue'

const route = useRoute()
const restaurant = computed(() => getRestaurant(route.params.id))
</script>
