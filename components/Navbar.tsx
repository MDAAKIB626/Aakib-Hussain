'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const path = usePathname()

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.2rem 2.5rem',
      borderBottom: '1px solid #222',
      background: 'rgba(10,10,10,0.85)',
      backdropFilter: 'blur(16px)',
    }}>

      {/* Logo */}
      <Link href="/" style={{
        fontFamily: 'Georgia, serif',
        fontSize: 'clamp(1rem, 2vw, 1.4rem)',
        fontStyle: 'italic',
        color: '#f0ece4',
        textDecoration: 'none',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}>
        Aakib Hussain<span style={{ color: '#e8c547' }}>.</span>
      </Link>

      {/* Links */}
      <ul style={{
        display: 'flex',
        gap: 'clamp(1rem, 3vw, 2.5rem)',
        listStyle: 'none',
        margin: 0,
        padding: 0,
      }}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} style={{
              color: path === link.href ? '#e8c547' : '#6b6560',
              textDecoration: 'none',
              fontSize: 'clamp(9px, 1.2vw, 11px)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              transition: 'color 0.3s',
              borderBottom: path === link.href ? '1px solid #e8c547' : '1px solid transparent',
              paddingBottom: '2px',
              whiteSpace: 'nowrap',
            }}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}