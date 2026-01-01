import * as React from "react"

const NotFoundPage = () => (
  <div className="page">
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>The page you are looking for does not exist.</p>
      <a className="btn primary" href="/">
        Back to home
      </a>
    </main>
  </div>
)

export default NotFoundPage
