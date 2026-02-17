import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import RestaurantView from './views/RestaurantView.vue'
import AddRestaurantView from './views/AddRestaurantView.vue'
import EditRestaurantView from './views/EditRestaurantView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/restaurant/:id', component: RestaurantView },
    { path: '/add', component: AddRestaurantView },
    { path: '/edit/:id', component: EditRestaurantView },
  ]
})

createApp(App).use(router).mount('#app')
