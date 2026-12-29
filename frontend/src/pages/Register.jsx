import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import Input from '../components/Input.jsx'
import SubmitButton from '../components/SubmitButton.jsx'
import { registerUser } from '../services/auth.js'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    const found = {}
    if (!form.name.trim()) found.name = 'Enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email'
    if (form.password.length < 8) found.password = 'Use at least 8 characters'
    if (!form.confirm || form.confirm !== form.password) found.confirm = 'Passwords do not match'
    setErrors(found)
    if (Object.keys(found).length) return

    setLoading(true)
    await registerUser(form)
    setLoading(false)
    setMessage('Demo registration successful')
  }

  return (
    <AuthLayout title="Create account" subtitle="Turn videos into transcripts">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input label="Full name" name="name" placeholder="Your name"
          value={form.name} onChange={handleChange} error={errors.name} />
        <Input label="Email" name="email" type="email" placeholder="you@example.com"
          value={form.email} onChange={handleChange} error={errors.email} />
        <Input label="Password" name="password" type="password" placeholder="At least 8 characters"
          value={form.password} onChange={handleChange} error={errors.password} />
        <Input label="Confirm password" name="confirm" type="password" placeholder="Repeat password"
          value={form.confirm} onChange={handleChange} error={errors.confirm} />
        <SubmitButton loading={loading}>Register</SubmitButton>
      </form>

      {message && <p role="status" className="mt-4 text-emerald-700">{message}</p>}

      <p className="mt-6 text-sm text-neutral-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-violet-600 underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}
