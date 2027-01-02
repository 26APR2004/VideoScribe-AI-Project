import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import { AlertCircleIcon } from '../components/Icons.jsx'
import Input from '../components/Input.jsx'
import SubmitButton from '../components/SubmitButton.jsx'
import { useAuth } from '../hooks/useAuth.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getPasswordStrength(password) {
  if (!password) return { score: 0, label: '', color: '' }
  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/\d/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-rose-500' }
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' }
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-sky-500' }
  return { score: 4, label: 'Strong', color: 'bg-emerald-500' }
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (name === 'password' && errors.confirm) {
      setErrors((prev) => ({ ...prev, confirm: '' }))
    }
    if (apiError) setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')

    const found = {}
    if (form.name.trim().length < 2) found.name = 'Enter your full name (at least 2 characters)'
    if (!EMAIL_PATTERN.test(form.email.trim())) found.email = 'Enter a valid email address'
    if (form.password.length < 8) found.password = 'Use at least 8 characters'
    if (!form.confirm || form.confirm !== form.password) found.confirm = 'Passwords do not match'
    setErrors(found)
    if (Object.keys(found).length) return

    setLoading(true)
    try {
      const createdUser = await register(form)
      navigate('/login', {
        replace: true,
        state: { registered: true, email: createdUser.email },
      })
    } catch (err) {
      setApiError(err?.message || 'Unable to create your account right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Create account" subtitle="Start turning videos into searchable transcripts">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          required
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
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
        <div>
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            required
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          {form.password && (
            <div className="mt-2 flex items-center gap-2 px-1" aria-live="polite">
              <div className="flex flex-1 gap-1">
                {[1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      level <= strength.score
                        ? strength.color
                        : 'bg-neutral-200 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                {strength.label}
              </span>
            </div>
          )}
        </div>
        <Input
          label="Confirm password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          placeholder="Repeat password"
          required
          value={form.confirm}
          onChange={handleChange}
          error={errors.confirm}
        />
        <SubmitButton loading={loading}>Register</SubmitButton>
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
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-violet-600 underline decoration-violet-400/60 underline-offset-2 transition hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}
