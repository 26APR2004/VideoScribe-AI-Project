// Auth service layer.
// Replace the body of loginUser() and registerUser() with fetch() calls
// to your FastAPI backend once it is ready (e.g., import.meta.env.VITE_API_URL).

const STORAGE_KEY = 'videoscribe_user'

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
  const fallbackName = normalizedEmail.split('@')[0].replace(/[._-]+/g, ' ')
  const displayName = fallbackName.replace(/\b\w/g, (char) => char.toUpperCase())
  return saveUser({ name: displayName, email: normalizedEmail, role: 'user' })
}

export async function registerUser({ name, email }) {
  return saveUser({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    role: 'user',
  })
}

export function logoutUser() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors.
  }
}
