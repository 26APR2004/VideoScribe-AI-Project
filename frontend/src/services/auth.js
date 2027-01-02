// Auth service layer.
// Replace the body of loginUser() and registerUser() with fetch() calls
// to your FastAPI backend once it is ready (e.g., import.meta.env.VITE_API_URL).

const STORAGE_KEY = 'videoscribe_user'
const ACCOUNTS_KEY = 'videoscribe_registered_names'

function getRegisteredNames() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveUser(user) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  } catch {
    // Ignore storage errors (e.g., restricted browsing mode).
  }
  return user
}

export async function loginUser({ email }) {
  const normalizedEmail = email.trim().toLowerCase()
  const registeredNames = getRegisteredNames()
  const fallbackName = normalizedEmail.split('@')[0].replace(/[._-]+/g, ' ')
  const displayName =
    registeredNames[normalizedEmail] ||
    fallbackName.replace(/\b\w/g, (char) => char.toUpperCase())
  return saveUser({ name: displayName, email: normalizedEmail, role: 'user' })
}

export async function registerUser({ name, email }) {
  const normalizedEmail = email.trim().toLowerCase()
  const trimmedName = name.trim()
  try {
    const registeredNames = getRegisteredNames()
    registeredNames[normalizedEmail] = trimmedName
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(registeredNames))
  } catch {
    // Ignore storage errors (e.g., restricted browsing mode).
  }
  return { name: trimmedName, email: normalizedEmail, role: 'user' }
}

export function logoutUser() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors.
  }
}
