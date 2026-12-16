import { ref } from 'vue'
import { users } from './data/users.js'
import { resetShop } from './cart.js'

// Shared state: lives outside components so it survives route changes.
export const currentUser = ref(null)

export function login(email, password) {
  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) return false
  currentUser.value = { id: user.id, email: user.email, role: user.role }
  return true
}

export function logout() {
  resetShop()
  currentUser.value = null
}
