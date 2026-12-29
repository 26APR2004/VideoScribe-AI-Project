// Dummy functions. Replace them with real API calls when the backend is ready.
const wait = () => new Promise((resolve) => setTimeout(resolve, 300))

export async function loginUser({ email }) {
  await wait()
  return { email }
}

export async function registerUser({ name, email }) {
  await wait()
  return { name, email }
}
