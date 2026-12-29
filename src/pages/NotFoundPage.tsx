import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="not-found"><span className="eyebrow">PAGE NOT FOUND</span><h1>We couldn’t find that page.</h1><Link className="button button-dark" to="/">Back to home</Link></section>
}
