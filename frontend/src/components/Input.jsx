import { useId, useState } from 'react'

export default function Input({ label, type = 'text', error, ...props }) {
  const id = useId()
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <div className={`flex items-center rounded-full border bg-white px-5 transition focus-within:border-violet-500 ${error ? 'border-rose-500' : 'border-neutral-200'}`}>
        <input id={id} type={isPassword && show ? 'text' : type} aria-invalid={Boolean(error)}
          className="w-full bg-transparent py-3 outline-none placeholder:text-neutral-400" {...props} />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="pl-3 text-sm text-neutral-500 hover:text-neutral-900">
            {show ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
    </div>
  )
}
