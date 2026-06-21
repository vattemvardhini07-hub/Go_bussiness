import { Link } from 'react-router-dom'

function Notfound() {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background:
          'linear-gradient(135deg, #081229, #1a2d4d, #2e2d7a)',
        color: 'white',
      }}
    >
      <h1>404 - Page Not Found</h1>

      <p>This page does not exist.</p>

      <Link
        to="/"
        style={{
          marginTop: '20px',
          padding: '12px 24px',
          background: '#2563eb',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
        }}
      >
        Back to Dashboard
      </Link>
    </div>
  )
}

export default Notfound