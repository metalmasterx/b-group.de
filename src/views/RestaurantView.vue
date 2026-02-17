<template>
  <div class="container" v-if="restaurant">
    <div class="back-row">
      <router-link to="/" class="back-link">← Back to Archive</router-link>
    </div>

    <div class="detail-header">
      <div class="detail-title-block">
        <h1 class="page-title">{{ restaurant.name }}</h1>
        <p class="page-subtitle">{{ restaurant.cuisine }} · {{ formatDate(restaurant.visitDate) }}</p>
        <p class="address">📍 {{ restaurant.address }}</p>
      </div>
      <div class="score-badge">
        <span class="big-score">{{ overallAvg(restaurant.ratings) }}</span>
        <span class="score-label">/ 5.0 avg</span>
      </div>
    </div>

    <div class="divider"></div>

    <div class="section-grid">
      <!-- RATINGS -->
      <section class="section-box">
        <h3 class="section-title">Ratings</h3>
        <div class="rating-cats">
          <div class="cat-row">
            <span class="cat-label">🏮 Atmosphere</span>
            <StarRating :model-value="Math.round(avgRating(restaurant.ratings, 'atmosphere'))" :readonly="true" />
            <span class="cat-score">{{ avgRating(restaurant.ratings, 'atmosphere').toFixed(1) }}</span>
          </div>
          <div class="cat-row">
            <span class="cat-label">🍴 Food</span>
            <StarRating :model-value="Math.round(avgRating(restaurant.ratings, 'food'))" :readonly="true" />
            <span class="cat-score">{{ avgRating(restaurant.ratings, 'food').toFixed(1) }}</span>
          </div>
          <div class="cat-row">
            <span class="cat-label">🍺 Drinks</span>
            <StarRating :model-value="Math.round(avgRating(restaurant.ratings, 'drinks'))" :readonly="true" />
            <span class="cat-score">{{ avgRating(restaurant.ratings, 'drinks').toFixed(1) }}</span>
          </div>
        </div>

        <div class="divider"></div>
        <h4 class="subsection-title">Individual Ratings</h4>
        <div class="member-ratings">
          <div v-for="r in restaurant.ratings" :key="r.member" class="member-rating-row">
            <span class="member-name">{{ r.member }}</span>
            <span class="mini-rating"><span class="mini-label">Atm</span> {{ r.atmosphere }}★</span>
            <span class="mini-rating"><span class="mini-label">Food</span> {{ r.food }}★</span>
            <span class="mini-rating"><span class="mini-label">Drinks</span> {{ r.drinks }}★</span>
          </div>
        </div>
      </section>

      <!-- DETAILS -->
      <div class="side-col">
        <section class="section-box">
          <h3 class="section-title">Who Was There</h3>
          <div class="tag-list">
            <span v-for="p in restaurant.participants" :key="p" class="tag tag-person">{{ p }}</span>
          </div>
        </section>

        <section class="section-box">
          <h3 class="section-title">Beers on Tap / Menu</h3>
          <div class="tag-list">
            <span v-for="b in restaurant.beers" :key="b" class="tag beer-tag">🍺 {{ b }}</span>
          </div>
          <p v-if="!restaurant.beers || restaurant.beers.length === 0" class="muted-text">No beers recorded.</p>
        </section>

        <section class="section-box" v-if="restaurant.notes">
          <h3 class="section-title">Notes</h3>
          <p class="notes-text">{{ restaurant.notes }}</p>
        </section>
      </div>
    </div>

    <div class="divider"></div>

    <div class="action-row">
      <router-link :to="`/edit/${restaurant.id}`" class="btn btn-ghost">✏️ Edit</router-link>
      <button class="btn btn-danger" @click="confirmDelete">🗑 Delete</button>
    </div>
  </div>

  <div class="container" v-else>
    <p style="color:var(--muted)">Restaurant not found.</p>
    <router-link to="/" class="btn btn-ghost" style="margin-top:1rem">← Back</router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getRestaurant, deleteRestaurant, avgRating, overallAvg } from '../store.js'
import StarRating from '../components/StarRating.vue'

const route = useRoute()
const router = useRouter()
const restaurant = computed(() => getRestaurant(route.params.id))

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('de-DE', { year: 'numeric', month: 'long', day: 'numeric' })
}

function confirmDelete() {
  if (confirm(`Delete "${restaurant.value.name}"? This cannot be undone.`)) {
    deleteRestaurant(restaurant.value.id)
    router.push('/')
  }
}
</script>

<style scoped>
.back-row { margin-bottom: 1.5rem; }
.back-link {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--muted);
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: color 0.2s;
}
.back-link:hover { color: var(--amber); }

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}
.address { font-size: 0.9rem; color: var(--muted); margin-top: 0.4rem; }

.score-badge {
  background: linear-gradient(135deg, rgba(212,135,10,0.2), rgba(240,168,32,0.08));
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  padding: 1rem 1.8rem;
  text-align: center;
}
.big-score {
  display: block;
  font-family: var(--font-display);
  font-size: 3.5rem;
  color: var(--amber-pale);
  line-height: 1;
  font-weight: 700;
}
.score-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  letter-spacing: 0.08em;
}

.section-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 1.5rem;
  align-items: start;
}

.section-box {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.4rem;
  margin-bottom: 1.2rem;
}

.section-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--amber);
  margin-bottom: 1rem;
}

.subsection-title {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin-bottom: 0.8rem;
}

.rating-cats { display: flex; flex-direction: column; gap: 0.7rem; }
.cat-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.cat-label {
  font-size: 0.9rem;
  width: 130px;
  flex-shrink: 0;
}
.cat-score {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--amber-light);
  margin-left: auto;
}

.member-ratings { display: flex; flex-direction: column; gap: 0.6rem; }
.member-rating-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0.7rem;
  background: var(--surface2);
  border-radius: 6px;
  flex-wrap: wrap;
}
.member-name {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 0.92rem;
  color: var(--cream);
  min-width: 70px;
}
.mini-rating {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--amber-light);
}
.mini-label { color: var(--muted); margin-right: 2px; }

.tag-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.beer-tag {
  background: rgba(180,100,0,0.15);
  color: var(--amber-pale);
  border-color: rgba(212,135,10,0.25);
}

.notes-text {
  font-style: italic;
  color: var(--cream-dim);
  line-height: 1.7;
  font-size: 0.95rem;
}

.muted-text { color: var(--muted); font-size: 0.88rem; }

.action-row {
  display: flex;
  gap: 1rem;
}

@media (max-width: 768px) {
  .section-grid { grid-template-columns: 1fr; }
}
</style>
