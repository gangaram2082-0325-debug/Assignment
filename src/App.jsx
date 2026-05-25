import React from 'react'
import ContactForm from './components/ContactForm'

export default function App() {
  return (
    <div className="min-vh-100 d-flex align-items-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="text-center mb-4">
              <h1 className="display-6 fw-bold">Contact Us</h1>
              <p className="text-muted">
                {import.meta.env.VITE_APP_NAME || 'React Form Demo'} &mdash; fill
                out the form below and we&rsquo;ll get back to you.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
