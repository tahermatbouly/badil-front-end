import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        background: '#0b1414',
        color: '#f1f5f4',
        fontFamily: "'Inter', system-ui, sans-serif",
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 420 }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 0.5rem' }}>
          Badil
        </h1>
        <p style={{ margin: '0 0 1.5rem', color: '#7d9d9a', fontSize: '0.95rem' }}>
          AI-powered industrial symbiosis marketplace — B2B waste-to-resource
          exchange.
        </p>
        <Link
          to="/admin"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.65rem 1.25rem',
            borderRadius: 8,
            background: '#4fd1c5',
            color: '#0b1414',
            fontWeight: 600,
            textDecoration: 'none',
            fontSize: '0.9rem',
          }}
        >
          Open admin dashboard
        </Link>
      </div>
    </div>
  )
}
