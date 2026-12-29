import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import Input from '../components/Input.jsx'
import SubmitButton from '../components/SubmitButton.jsx'
import { loginUser } from '../services/auth.js'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    const found = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email'
    if (!form.password) found.password = 'Enter your password'
    setErrors(found)
    if (Object.keys(found).length) return

    setLoading(true)
    await loginUser(form)
    setLoading(false)
    setMessage('Demo login successful')
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to continue">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input label="Email" name="email" type="email" placeholder="you@example.com"
          value={form.email} onChange={handleChange} error={errors.email} />
        <Input label="Password" name="password" type="password" placeholder="Your password"
          value={form.password} onChange={handleChange} error={errors.password} />
        <SubmitButton loading={loading}>Log in</SubmitButton>
      </form>

      {message && <p role="status" className="mt-4 text-emerald-700">{message}</p>}

      <p className="mt-6 text-sm text-neutral-500">
        New here?{' '}
        <Link to="/register" className="font-semibold text-violet-600 underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
