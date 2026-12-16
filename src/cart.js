import { ref, computed } from 'vue'
import { resources } from './data/resources.js'

// In-memory state shared by all screens.
export const cartIds = ref([])
export const purchasedIds = ref([])

export const cartItems = computed(() => resources.filter((r) => cartIds.value.includes(r.id)))
export const purchasedItems = computed(() => resources.filter((r) => purchasedIds.value.includes(r.id)))
export const total = computed(() => cartItems.value.reduce((sum, r) => sum + r.price, 0))

export function isInCart(id) {
  return cartIds.value.includes(id)
}
export function isPurchased(id) {
  return purchasedIds.value.includes(id)
}
export function toggleCart(id) {
  if (isPurchased(id)) return
  cartIds.value = isInCart(id) ? cartIds.value.filter((x) => x !== id) : [...cartIds.value, id]
}
export function buyAll() {
  purchasedIds.value = [...purchasedIds.value, ...cartIds.value]
  cartIds.value = []
}
export function resetShop() {
  cartIds.value = []
  purchasedIds.value = []
}
