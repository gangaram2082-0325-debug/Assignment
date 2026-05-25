import React, { useState } from 'react'
import { submitContactForm } from '../services/api'

const INITIAL = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Name is required.'
  }
  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.message.trim()) {
    errors.message = 'Message is required.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }
  return errors
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState(null)
  const [success, setSuccess] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate({ ...form, [name]: value })[name] || '' }))

      const updated = { ...form, [name]: value }
      const fieldErrors = validate(updated)
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name] || '',
      }))
    }
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const fieldErrors = validate(form)
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] || '' }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError(null)
    setSuccess(null)

    const fieldErrors = validate(form)
    setErrors(fieldErrors)
    setTouched({ name: true, email: true, message: true })

    if (Object.keys(fieldErrors).length > 0) return

    setSubmitting(true)
    try {
      const result = await submitContactForm({
        title: `Message from ${form.name}`,
        body: form.message,
        userId: form.email,
      })
      setSuccess(`Submitted successfully! (ID: ${result.id})`)
      setForm(INITIAL)
      setTouched({})
      setErrors({})
    } catch (err) {
      if (err.name === 'ApiError') {
        setServerError(err.message)
      } else if (err instanceof TypeError && err.message === 'Failed to fetch') {
        setServerError('Network error — please check your connection and try again.')
      } else {
        setServerError('An unexpected error occurred. Please try again later.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  function fieldClass(name) {
    return `form-control${errors[name] && touched[name] ? ' is-invalid' : ''}`
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4">
        {serverError && (
          <div className="alert alert-danger d-flex align-items-center gap-2" role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="flex-shrink-0" viewBox="0 0 16 16">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
              <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z" />
            </svg>
            <span>{serverError}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success d-flex align-items-center gap-2" role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="flex-shrink-0" viewBox="0 0 16 16">
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
            </svg>
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name <span className="text-danger">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={fieldClass('name')}
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.name && touched.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email <span className="text-danger">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={fieldClass('email')}
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && touched.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              Message <span className="text-danger">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              className={fieldClass('message')}
              placeholder="Your message (min. 10 characters)"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.message && touched.message && (
              <div className="invalid-feedback">{errors.message}</div>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Sending...
              </>
            ) : (
              'Submit'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
