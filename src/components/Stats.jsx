import tcs from '../assets/logos/tcs.png'
import infosys from '../assets/logos/infosys.png'
import wipro from '../assets/logos/wipro.png'
import amazon from '../assets/logos/amazon.png'
import cognizant from '../assets/logos/cognizant.png'
import hcl from '../assets/logos/hcl.png'
import accenture from '../assets/logos/accenture.png'
import ibm from '../assets/logos/ibm.png'
import capgemini from '../assets/logos/capgemini.png'
import techmahindra from '../assets/logos/techmahindra.png'

import { useWindowSize } from '../hooks/useWindowSize'


const stats = [
  { icon: '🎓', num: '5,000+', label: 'Students Placed', color: '#3b82f6', bg: '#eff6ff' },
  { icon: '🚀', num: '98%', label: 'Placement Rate', color: '#1a3c6e', bg: '#e8eef7' },
  { icon: '🤝', num: '200+', label: 'Hiring Partners', color: '#10b981', bg: '#ecfdf5' },
  { icon: '👨‍🏫', num: '50+', label: 'Expert Trainers', color: '#8b5cf6', bg: '#f5f3ff' },
  { icon: '🏆', num: '8+', label: 'Years Experience', color: '#f59e0b', bg: '#fffbeb' },
  { icon: '💻', num: '15+', label: 'Live Projects', color: '#ef4444', bg: '#fef2f2' },
]

const companies = [
  { name: 'TCS', logo: tcs },
  { name: 'Infosys', logo: infosys },
  { name: 'Wipro', logo: wipro },
  { name: 'Amazon', logo: amazon },
  { name: 'Cognizant', logo: cognizant },
  { name: 'HCL', logo: hcl },
  { name: 'Accenture', logo: accenture },
  { name: 'IBM', logo: ibm },
  { name: 'Capgemini', logo: capgemini },
  { name: 'Tech Mahindra', logo: techmahindra },
]

export default function Stats() {
  const { isMobile, isTablet } = useWindowSize()

  return (
    <>
      {/* Stats Cards */}
      <div style={{
        background: '#fff',
        padding: isMobile ? '30px 16px' : isTablet ? '40px 30px' : '60px',
        display: 'grid',
        gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : isTablet ? 'repeat(3,1fr)' : 'repeat(6,1fr)',
        gap: '16px'
      }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px',
            padding: isMobile ? '20px 12px' : '28px 36px', textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,.04)'
          }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: '14px', background: s.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '28px', margin: '0 auto 16px'
            }}>{s.icon}</div>
            <div style={{ fontSize: isMobile ? '28px' : '36px', fontWeight: 800, color: s.color, marginBottom: '6px' }}>{s.num}</div>
            <div style={{ fontSize: '14px', color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Company Logos */}
      <div style={{
        background: '#fff',
        padding: isMobile ? '16px 16px 40px' : '20px 60px 50px',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '12px', letterSpacing: '2px', color: '#64748b',
          fontWeight: 600, textTransform: 'uppercase', marginBottom: '24px'
        }}>
          Our Students Work At
        </div>
        <div style={{
          display: 'flex', justifyContent: 'center',
          flexWrap: 'wrap', gap: isMobile ? '16px' : '32px',
          alignItems: 'center'
        }}>
          {companies.map(c => (
  <div key={c.name} style={{
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: '6px'
  }}>
    <img
      src={c.logo}
      alt={c.name}
      style={{
         width: isMobile ? '80px' : '120px',
        height: isMobile ? '40px' : '50px',
        objectFit: 'contain',
        filter: 'none',
        opacity: 0.7,
        transition: 'all 0.2s'
      }}
     
    />
   
  </div>
))}
        </div>
      </div>
    </>
  )
}