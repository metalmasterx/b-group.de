// store.js - JSON-based data store using localStorage

const STORAGE_KEY = 'b-group-restaurants'

const defaultMembers = ['Alex', 'Ben', 'Chris', 'Dana', 'Emil']

const sampleData = [
  {
    id: '1',
    name: 'Zum Goldenen Hahn',
    address: 'Hauptstraße 12, Berlin',
    cuisine: 'German',
    visitDate: '2024-11-15',
    participants: ['Alex', 'Ben', 'Chris'],
    beers: ['Augustiner Hell', 'Berliner Pilsner', 'Hefeweizen'],
    notes: 'Great Schnitzel, cozy atmosphere, the staff was very friendly. Would definitely go back!',
    ratings: [
      { member: 'Alex', atmosphere: 4, food: 5, drinks: 4 },
      { member: 'Ben', atmosphere: 5, food: 4, drinks: 3 },
      { member: 'Chris', atmosphere: 4, food: 4, drinks: 4 }
    ]
  },
  {
    id: '2',
    name: 'Trattoria Napoli',
    address: 'Bergmannstraße 45, Berlin',
    cuisine: 'Italian',
    visitDate: '2024-12-03',
    participants: ['Alex', 'Dana', 'Emil'],
    beers: ['Moretti', 'Peroni'],
    notes: 'Authentic Neapolitan pizza. The wood-fired oven makes all the difference.',
    ratings: [
      { member: 'Alex', atmosphere: 3, food: 5, drinks: 4 },
      { member: 'Dana', atmosphere: 4, food: 5, drinks: 3 },
      { member: 'Emil', atmosphere: 3, food: 4, drinks: 3 }
    ]
  }
]

export function loadRestaurants() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  // Seed with sample data on first load
  saveRestaurants(sampleData)
  return sampleData
}

export function saveRestaurants(restaurants) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurants))
}

export function getRestaurant(id) {
  return loadRestaurants().find(r => r.id === id)
}

export function addRestaurant(restaurant) {
  const restaurants = loadRestaurants()
  restaurant.id = Date.now().toString()
  restaurants.push(restaurant)
  saveRestaurants(restaurants)
  return restaurant
}

export function updateRestaurant(updated) {
  const restaurants = loadRestaurants()
  const idx = restaurants.findIndex(r => r.id === updated.id)
  if (idx !== -1) restaurants[idx] = updated
  saveRestaurants(restaurants)
}

export function deleteRestaurant(id) {
  const restaurants = loadRestaurants().filter(r => r.id !== id)
  saveRestaurants(restaurants)
}

export function getMembers() {
  const stored = localStorage.getItem('b-group-members')
  if (stored) return JSON.parse(stored)
  localStorage.setItem('b-group-members', JSON.stringify(defaultMembers))
  return defaultMembers
}

export function saveMembers(members) {
  localStorage.setItem('b-group-members', JSON.stringify(members))
}

export function avgRating(ratings, key) {
  if (!ratings || ratings.length === 0) return 0
  const valid = ratings.filter(r => r[key] != null)
  if (valid.length === 0) return 0
  return valid.reduce((sum, r) => sum + r[key], 0) / valid.length
}

export function overallAvg(ratings) {
  const atm = avgRating(ratings, 'atmosphere')
  const food = avgRating(ratings, 'food')
  const drinks = avgRating(ratings, 'drinks')
  return ((atm + food + drinks) / 3).toFixed(1)
}
