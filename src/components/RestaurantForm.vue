<template>
  <div class="container">
    <div class="back-row">
      <router-link to="/" class="back-link">← Back to Archive</router-link>
    </div>

    <h1 class="page-title">{{ isEdit ? 'Edit Visit' : 'Add New Visit' }}</h1>
    <p class="page-subtitle">{{ isEdit ? 'Update the details below' : 'Log a restaurant visit for the B-Group' }}</p>

    <form @submit.prevent="handleSubmit" class="form-layout">

      <!-- RESTAURANT DETAILS -->
      <div class="form-section">
        <h3 class="form-section-title">Restaurant Details</h3>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Restaurant Name *</label>
            <input v-model="form.name" class="form-input" required placeholder="e.g. Zum Goldenen Hahn" />
          </div>
          <div class="form-group">
            <label class="form-label">Cuisine Type</label>
            <input v-model="form.cuisine" class="form-input" placeholder="e.g. German, Italian, Japanese" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Address</label>
            <input v-model="form.address" class="form-input" placeholder="Street, City" />
          </div>
          <div class="form-group">
            <label class="form-label">Visit Date</label>
            <input v-model="form.visitDate" class="form-input" type="date" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Notes / Impressions</label>
          <textarea v-model="form.notes" class="form-textarea" placeholder="How was it overall? Any highlights or lowlights?" />
        </div>
      </div>

      <div class="divider"></div>

      <!-- BEERS -->
      <div class="form-section">
        <h3 class="form-section-title">Beers Available</h3>
        <div class="beer-input-row">
          <input
            v-model="newBeer"
            class="form-input"
            placeholder="Add a beer (e.g. Augustiner Hell)"
            @keydown.enter.prevent="addBeer"
          />
          <button type="button" class="btn btn-ghost" @click="addBeer">Add</button>
        </div>
        <div class="tag-list">
          <span v-for="(b, i) in form.beers" :key="i" class="tag beer-tag removable" @click="removeBeer(i)">
            🍺 {{ b }} ×
          </span>
        </div>
      </div>

      <div class="divider"></div>

      <!-- PARTICIPANTS -->
      <div class="form-section">
        <h3 class="form-section-title">Who Participated?</h3>
        <div class="members-grid">
          <label
            v-for="m in allMembers"
            :key="m"
            class="member-checkbox"
            :class="{ selected: form.participants.includes(m) }"
          >
            <input type="checkbox" :value="m" v-model="form.participants" />
            {{ m }}
          </label>
        </div>
        <div class="new-member-row">
          <input v-model="newMember" class="form-input small-input" placeholder="Add new member name" @keydown.enter.prevent="addMember" />
          <button type="button" class="btn btn-ghost" @click="addMember">Add Member</button>
        </div>
      </div>

      <div class="divider"></div>

      <!-- RATINGS -->
      <div class="form-section">
        <h3 class="form-section-title">Individual Ratings</h3>
        <p class="form-hint">Ratings from each participant (1–5 stars per category)</p>

        <div v-if="form.participants.length === 0" class="form-hint muted">
          Select participants above to add their ratings.
        </div>

        <div class="ratings-grid">
          <div v-for="member in form.participants" :key="member" class="rating-card">
            <div class="rater-name">{{ member }}</div>
            <div class="rating-field">
              <span class="rating-label">🏮 Atmosphere</span>
              <StarRating v-model="getRating(member).atmosphere" />
            </div>
            <div class="rating-field">
              <span class="rating-label">🍴 Food</span>
              <StarRating v-model="getRating(member).food" />
            </div>
            <div class="rating-field">
              <span class="rating-label">🍺 Drinks</span>
              <StarRating v-model="getRating(member).drinks" />
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div class="submit-row">
        <router-link to="/" class="btn btn-ghost">Cancel</router-link>
        <button type="submit" class="btn btn-primary">
          {{ isEdit ? '💾 Save Changes' : '🍻 Log Visit' }}
        </button>
      </div>

    </form>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { addRestaurant, updateRestaurant, getMembers, saveMembers } from '../store.js'
import StarRating from './StarRating.vue'

const props = defineProps({
  initial: { type: Object, default: null },
  isEdit: { type: Boolean, default: false }
})

const router = useRouter()
const allMembers = ref(getMembers())
const newMember = ref('')
const newBeer = ref('')

const form = reactive({
  id: props.initial?.id || null,
  name: props.initial?.name || '',
  cuisine: props.initial?.cuisine || '',
  address: props.initial?.address || '',
  visitDate: props.initial?.visitDate || new Date().toISOString().split('T')[0],
  notes: props.initial?.notes || '',
  beers: props.initial?.beers ? [...props.initial.beers] : [],
  participants: props.initial?.participants ? [...props.initial.participants] : [],
  ratings: props.initial?.ratings ? JSON.parse(JSON.stringify(props.initial.ratings)) : []
})

function getRating(member) {
  let rating = form.ratings.find(r => r.member === member)
  if (!rating) {
    rating = reactive({ member, atmosphere: 0, food: 0, drinks: 0 })
    form.ratings.push(rating)
  }
  return rating
}

// Cleanup ratings when participants change
watch(() => form.participants, (newP) => {
  form.ratings = form.ratings.filter(r => newP.includes(r.member))
}, { deep: true })

function addBeer() {
  const b = newBeer.value.trim()
  if (b && !form.beers.includes(b)) form.beers.push(b)
  newBeer.value = ''
}

function removeBeer(i) { form.beers.splice(i, 1) }

function addMember() {
  const m = newMember.value.trim()
  if (m && !allMembers.value.includes(m)) {
    allMembers.value.push(m)
    saveMembers(allMembers.value)
  }
  newMember.value = ''
}

function handleSubmit() {
  const data = {
    id: form.id,
    name: form.name,
    cuisine: form.cuisine,
    address: form.address,
    visitDate: form.visitDate,
    notes: form.notes,
    beers: [...form.beers],
    participants: [...form.participants],
    ratings: form.ratings.map(r => ({ ...r }))
  }
  if (props.isEdit) {
    updateRestaurant(data)
  } else {
    addRestaurant(data)
  }
  router.push('/')
}
</script>

<style scoped>
.back-row { margin-bottom: 1.5rem; }
.back-link {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s;
}
.back-link:hover { color: var(--amber); }

.form-layout { max-width: 800px; }

.form-section { margin-bottom: 0.5rem; }
.form-section-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--cream);
  margin-bottom: 1.2rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-hint {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--muted);
  margin-bottom: 1rem;
}
.muted { color: var(--muted); }

.beer-input-row {
  display: flex;
  gap: 0.8rem;
  margin-bottom: 0.8rem;
}

.tag-list { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }

.beer-tag {
  background: rgba(180,100,0,0.15);
  color: var(--amber-pale);
  border-color: rgba(212,135,10,0.25);
  cursor: pointer;
  transition: background 0.15s;
}
.beer-tag.removable:hover { background: rgba(192,57,43,0.2); color: #f08080; }

.members-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1rem;
}

.member-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.15s;
  user-select: none;
}
.member-checkbox input { display: none; }
.member-checkbox:hover { border-color: var(--amber); }
.member-checkbox.selected {
  background: rgba(46,204,113,0.1);
  border-color: rgba(46,204,113,0.4);
  color: #6edda0;
}

.new-member-row {
  display: flex;
  gap: 0.8rem;
  margin-top: 0.5rem;
}
.small-input { max-width: 260px; }

.ratings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.rating-card {
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
}

.rater-name {
  font-family: var(--font-display);
  font-size: 1rem;
  font-style: italic;
  color: var(--amber-light);
  margin-bottom: 0.8rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.rating-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.rating-label { font-size: 0.82rem; color: var(--cream-dim); }

.submit-row {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

@media (max-width: 640px) {
  .form-row { grid-template-columns: 1fr; }
}
</style>
