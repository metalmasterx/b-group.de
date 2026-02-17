<template>
  <div class="container">
    <div class="home-header">
      <div>
        <h1 class="page-title">The Archive</h1>
        <p class="page-subtitle">{{ restaurants.length }} restaurants visited</p>
      </div>
      <div class="header-stats">
        <div class="stat">
          <span class="stat-value">{{ totalVisits }}</span>
          <span class="stat-label">Total Visits</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ uniqueCuisines }}</span>
          <span class="stat-label">Cuisines</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ totalBeers }}</span>
          <span class="stat-label">Beers Tried</span>
        </div>
      </div>
    </div>

    <div class="controls">
      <input
        v-model="search"
        class="form-input search-input"
        placeholder="Search restaurants, beers, cuisine…"
      />
      <select v-model="sortBy" class="form-select sort-select">
        <option value="date">Sort: Latest</option>
        <option value="rating">Sort: Rating</option>
        <option value="name">Sort: Name</option>
      </select>
    </div>

    <div v-if="filtered.length === 0" class="empty-state">
      <div class="empty-icon">🍽️</div>
      <p>No restaurants found. Time for a new visit!</p>
      <router-link to="/add" class="btn btn-primary" style="margin-top:1rem">Add First Visit</router-link>
    </div>

    <div class="restaurant-grid">
      <router-link
        v-for="r in filtered"
        :key="r.id"
        :to="`/restaurant/${r.id}`"
        class="card restaurant-card"
      >
        <div class="card-top">
          <div>
            <h2 class="restaurant-name">{{ r.name }}</h2>
            <p class="restaurant-meta">
              <span class="tag">{{ r.cuisine }}</span>
              <span class="meta-date">{{ formatDate(r.visitDate) }}</span>
            </p>
          </div>
          <div class="overall-score">
            <span class="score-num">{{ overallAvg(r.ratings) }}</span>
            <span class="score-star">★</span>
          </div>
        </div>

        <p class="restaurant-address">📍 {{ r.address }}</p>

        <div class="rating-row">
          <span class="rating-item">
            <span class="rating-icon">🏮</span>
            <StarRating :model-value="Math.round(avgRating(r.ratings, 'atmosphere'))" :readonly="true" />
          </span>
          <span class="rating-item">
            <span class="rating-icon">🍴</span>
            <StarRating :model-value="Math.round(avgRating(r.ratings, 'food'))" :readonly="true" />
          </span>
          <span class="rating-item">
            <span class="rating-icon">🍺</span>
            <StarRating :model-value="Math.round(avgRating(r.ratings, 'drinks'))" :readonly="true" />
          </span>
        </div>

        <div class="participants">
          <span v-for="p in r.participants" :key="p" class="tag tag-person">{{ p }}</span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { loadRestaurants, avgRating, overallAvg } from '../store.js'
import StarRating from '../components/StarRating.vue'

const restaurants = ref(loadRestaurants())
const search = ref('')
const sortBy = ref('date')

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('de-DE', { year: 'numeric', month: 'short', day: 'numeric' })
}

const filtered = computed(() => {
  let list = [...restaurants.value]
  const q = search.value.toLowerCase()
  if (q) {
    list = list.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.cuisine?.toLowerCase().includes(q) ||
      r.beers?.some(b => b.toLowerCase().includes(q)) ||
      r.address?.toLowerCase().includes(q)
    )
  }
  if (sortBy.value === 'date') list.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate))
  if (sortBy.value === 'rating') list.sort((a, b) => overallAvg(b.ratings) - overallAvg(a.ratings))
  if (sortBy.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
  return list
})

const totalVisits = computed(() => restaurants.value.length)
const uniqueCuisines = computed(() => new Set(restaurants.value.map(r => r.cuisine)).size)
const totalBeers = computed(() => new Set(restaurants.value.flatMap(r => r.beers || [])).size)
</script>

<style scoped>
.home-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.header-stats {
  display: flex;
  gap: 1.5rem;
}

.stat {
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.8rem 1.2rem;
  min-width: 80px;
}
.stat-value {
  display: block;
  font-family: var(--font-display);
  font-size: 1.8rem;
  color: var(--amber-pale);
  line-height: 1;
}
.stat-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  margin-top: 0.3rem;
}

.controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}
.search-input { flex: 1; }
.sort-select { width: 160px; }

.restaurant-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.2rem;
}

.restaurant-card {
  display: block;
  text-decoration: none;
  color: inherit;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.6rem;
}

.restaurant-name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--cream);
  margin-bottom: 0.4rem;
  font-weight: 700;
}

.restaurant-meta {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.meta-date {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
}

.overall-score {
  display: flex;
  align-items: baseline;
  gap: 2px;
  background: rgba(212,135,10,0.12);
  border: 1px solid rgba(212,135,10,0.25);
  border-radius: 8px;
  padding: 0.35rem 0.7rem;
  flex-shrink: 0;
}
.score-num {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--amber-pale);
  font-weight: 700;
  line-height: 1;
}
.score-star { color: var(--amber); font-size: 0.9rem; }

.restaurant-address {
  font-size: 0.82rem;
  color: var(--muted);
  margin-bottom: 0.9rem;
}

.rating-row {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-bottom: 0.9rem;
}

.rating-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
}
.rating-icon { font-size: 0.9rem; width: 1.2rem; text-align: center; }

.participants { display: flex; flex-wrap: wrap; gap: 0.4rem; }

.empty-state {
  text-align: center;
  padding: 5rem 2rem;
  color: var(--muted);
}
.empty-icon { font-size: 3rem; margin-bottom: 1rem; }
</style>
