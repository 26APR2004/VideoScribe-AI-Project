import { useId, useState } from 'react'
import { AlertCircleIcon, EyeIcon, EyeOffIcon } from './Icons.jsx'

export default function Input({ label, type = 'text', error, helperText, ...props }) {
  const id = useId()
  const errorId = `${id}-error`
  const helperId = `${id}-helper`
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  const describedBy = [
    error ? errorId : null,
    helperText && !error ? helperId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#3d2142] dark:text-neutral-200">
        {label}{' '}
        {props.required && (
          <span aria-hidden="true" className="text-rose-500">
            *
          </span>
        )}
      </label>
      <div
        className={`flex items-center overflow-hidden rounded-full border bg-white shadow-sm transition focus-within:ring-2 dark:bg-slate-800 ${
          isPassword ? 'pr-2' : ''
        } ${
          error
            ? 'border-rose-500 focus-within:border-rose-500 focus-within:ring-rose-500/20 dark:border-rose-500'
            : 'border-neutral-200 focus-within:border-violet-500 focus-within:ring-violet-500/20 dark:border-slate-700 dark:focus-within:border-violet-400'
        }`}
      >
        <input
          id={id}
          type={isPassword && show ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`w-full bg-transparent py-3 text-sm text-[#3d2142] outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-neutral-500 ${
            isPassword ? 'pl-4 pr-2' : 'px-4'
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            aria-label={show ? 'Hide password' : 'Show password'}
            aria-pressed={show}
            className="ml-2 cursor-pointer rounded-full p-1 text-neutral-500 transition hover:text-[#3d2142] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-neutral-400 dark:hover:text-white"
          >
            {show ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={helperId} className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          {helperText}
        </p>
      )}
    </div>
  )
}
