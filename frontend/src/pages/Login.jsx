import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import { AlertCircleIcon, CheckIcon } from '../components/Icons.jsx'
import Input from '../components/Input.jsx'
import SubmitButton from '../components/SubmitButton.jsx'
import { useAuth } from '../hooks/useAuth.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const registeredEmail = location.state?.registered ? location.state?.email || '' : ''
  const [form, setForm] = useState({ email: registeredEmail, password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (apiError) setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')

    const found = {}
    if (!EMAIL_PATTERN.test(form.email.trim())) found.email = 'Enter a valid email address'
    if (!form.password) found.password = 'Enter your password'
    setErrors(found)
    if (Object.keys(found).length) return

    setLoading(true)
    try {
      await login(form)
      navigate('/user', { replace: true })
    } catch (err) {
      setApiError(err?.message || 'Unable to sign in right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to access your VideoScribe workspace">
      {location.state?.registered && (
        <p
          role="status"
          className="mb-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
        >
          <CheckIcon className="h-4 w-4 shrink-0" />
          Account created! Log in to open your workspace.
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          required
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <SubmitButton loading={loading}>Log in</SubmitButton>
      </form>

      {apiError && (
        <p
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
        >
          <AlertCircleIcon className="h-4 w-4 shrink-0" />
          {apiError}
        </p>
      )}

      <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-300">
        New here?{' '}
        <Link
          to="/register"
          className="font-semibold text-violet-600 underline decoration-violet-400/60 underline-offset-2 transition hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
