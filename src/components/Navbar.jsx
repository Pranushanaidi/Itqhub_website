import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100, background: '#fff',
      borderBottom: '1px solid #e2e8f0', padding: '0 60px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '70px', boxShadow: '0 2px 12px rgba(0,0,0,.07)'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
          <polygon points="22,8 42,17 22,26 2,17" fill="#4f46e5"/>
          <path d="M10,20 L10,32 Q22,38 34,32 L34,20" fill="#4f46e5"/>
          <circle cx="22" cy="17" r="2.5" fill="white"/>
          <line x1="42" y1="17" x2="42" y2="27" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="42" cy="28" r="2" fill="#4f46e5"/>
        </svg>
        <span style={{ fontSize: '22px', fontWeight: 800, color: '#4f46e5' }}>ITqHub</span>
      </Link>

      <ul className="navbar-links" style={{ listStyle: 'none', gap: '32px' }}>
        {[['Home','/'],['Courses','/courses'],['About','/about'],['Contact','/contact']].map(([name,path]) => (
          <li key={name}><Link to={path} style={{ fontWeight: 500, fontSize: '15px', color: '#1e293b' }}>{name}</Link></li>
        ))}
      </ul>

      <div className="navbar-login" style={{ alignItems: 'center', gap: '16px' }}>
        <button onClick={() => navigate('/login')} style={{ background: 'transparent', border: 'none', color: '#1e293b', fontWeight: 600, fontSize: '15px', cursor: 'pointer' }}>👤 Login</button>
        <button onClick={() => navigate('/demo')} style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>Free Demo</button>
      </div>

      <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', fontSize: '26px', cursor: 'pointer', color: '#1e293b' }}>
        {menuOpen ? '✕' : '☰'}
      </button>

      {menuOpen && (
        <div style={{
          position: 'absolute', top: '70px', left: 0, right: 0,
          background: '#fff', borderBottom: '1px solid #e2e8f0',
          boxShadow: '0 8px 24px rgba(0,0,0,.1)', padding: '16px 24px',
          display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 99
        }}>
          {[['Home','/'],['Courses','/courses'],['About','/about'],['Contact','/contact']].map(([name,path]) => (
            <Link key={name} to={path} onClick={() => setMenuOpen(false)}
              style={{ fontWeight: 600, fontSize: '16px', color: '#1e293b', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
              {name}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button onClick={() => { navigate('/login'); setMenuOpen(false) }}
              style={{ flex: 1, background: '#f8fafc', border: '1.5px solid #e2e8f0', padding: '10px', borderRadius: '24px', fontWeight: 700, cursor: 'pointer' }}>
              👤 Login
            </button>
            <button onClick={() => { navigate('/demo'); setMenuOpen(false) }}
              style={{ flex: 1, background: '#4f46e5', color: '#fff', border: 'none', padding: '10px', borderRadius: '24px', fontWeight: 700, cursor: 'pointer' }}>
              Free Demo
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}