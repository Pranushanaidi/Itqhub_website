import { useNavigate } from 'react-router-dom'
import { useWindowSize } from '../hooks/useWindowSize'

export default function Hero() {
  const navigate = useNavigate()
  const { isMobile, isTablet } = useWindowSize()

  return (
    <section style={{
      position: 'relative',
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      padding: isMobile ? '40px 20px' : isTablet ? '60px 30px' : 'clamp(32px,5vw,60px) clamp(16px,4vw,60px)',
      gap: '40px',
      flexDirection: isMobile ? 'column' : 'row',  // ← key fix
      overflow: 'hidden'
    }}>
      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&auto=format&fit=crop&q=80"
        alt="students"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(10,22,40,0.92) 0%, rgba(15,32,68,0.88) 50%, rgba(26,60,110,0.82) 100%)',
        zIndex: 1
      }} />

      {/* Left Content */}
      <div style={{
        flex: 1,
        maxWidth: isMobile ? '100%' : '600px',
        width: '100%',           // ← key fix
        zIndex: 2,
        position: 'relative'
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)',
          color: '#fff', padding: '8px 18px', borderRadius: '30px',
          fontSize: '14px', fontWeight: 500, marginBottom: '24px'
        }}>
          🚀 #1 IT Training Institute in Hyderabad
        </div>

        <h1 style={{
          fontSize: isMobile ? '34px' : isTablet ? '42px' : 'clamp(30px,5vw,52px)',
          fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '20px'
        }}>
          Launch Your Tech<br />Career With<br />
          <span style={{ color: '#818cf8', fontStyle: 'italic' }}>Industry Experts</span>
        </h1>

        <p style={{
          fontSize: isMobile ? '15px' : '17px',
          color: 'rgba(255,255,255,.85)', lineHeight: 1.7, marginBottom: '28px'
        }}>
          Join 5000+ students who transformed their careers with hands-on
          training, real projects, and 100% placement support.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' }}>
          {['✅ 100% Job Assistance', '🏆 Industry Certified', '🎥 Live + Recorded', '∞ Lifetime Access'].map(b => (
            <span key={b} style={{
              background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)',
              color: '#fff', padding: '7px 14px', borderRadius: '20px', fontSize: '13px'
            }}>{b}</span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <button style={{
            background: '#1a3c6e', color: '#fff',
            padding: isMobile ? '12px 22px' : '14px 28px',
            borderRadius: '30px', fontWeight: 700,
            fontSize: isMobile ? '14px' : '15px',
            border: 'none', cursor: 'pointer'
          }} onClick={() => navigate('/courses')}>
            Explore Courses →
          </button>
          <button style={{
            background: 'transparent', color: '#fff',
            border: '2px solid rgba(255,255,255,.6)',
            padding: isMobile ? '12px 22px' : '14px 28px',
            borderRadius: '30px', fontWeight: 700,
            fontSize: isMobile ? '14px' : '15px', cursor: 'pointer'
          }} onClick={() => navigate('/demo')}>
            ▶ Book Free Demo
          </button>
        </div>
      </div>

      {/* Right Card — hidden on mobile */}
      {!isMobile && (
        <div style={{
          background: '#fff', borderRadius: '16px', padding: '28px',
          width: isTablet ? '360px' : 'min(440px, 100%)',
          boxShadow: '0 20px 60px rgba(0,0,0,.3)',
          zIndex: 2, position: 'relative', flexShrink: 0
        }}>
          <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#22c55e' }}>●</span>
            <span style={{ color: '#eab308' }}>●</span>
            <span style={{ color: '#ef4444' }}>●</span>
            &nbsp;itqhub.com — Student Success
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '1px', background: '#e2e8f0', borderRadius: '8px',
            overflow: 'hidden', marginBottom: '16px'
          }}>
            {[['5000+', 'Students Placed'], ['98%', 'Placement Rate'], ['200+', 'Hiring Partners'], ['50+', 'Expert Trainers']].map(([n, l]) => (
              <div key={l} style={{ background: '#fff', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: 800, color: '#1a3c6e' }}>{n}</div>
                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={{ fontWeight: 600, fontSize: '13px', marginBottom: '12px' }}>🔥 Top Trending Courses</div>

          {['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Docker'].map(c => (
            <div key={c} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: '14px' }}>
              <span><span style={{ color: '#22c55e' }}>✅</span> {c}</span>
              <span style={{ color: '#1a3c6e', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
                onClick={() => navigate('/courses')}>Enroll →</span>
            </div>
          ))}

          <button style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', marginTop: '12px' }}
            onClick={() => navigate('/courses')}>
            View All Courses
          </button>
        </div>
      )}

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2 }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,.3)' }} />
        <div style={{ width: '28px', height: '10px', borderRadius: '10px', background: '#1a3c6e' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,.3)' }} />
      </div>
    </section>
  )
}