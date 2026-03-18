'use client'
import { useEffect } from 'react'

export default function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor-dot')
    const ring = document.getElementById('cursor-ring')
    if (!cursor || !ring) return

    let ringX = 0, ringY = 0
    let mouseX = 0, mouseY = 0

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
    }

    // Smooth ring follow
    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', moveCursor)
    animate()

    // Hover effect on links/buttons
    const addHover = () => {
      ring.style.width = '56px'
      ring.style.height = '56px'
      ring.style.borderColor = '#c44569'
    }
    const removeHover = () => {
      ring.style.width = '36px'
      ring.style.height = '36px'
      ring.style.borderColor = '#e8c547'
    }

    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div id="cursor-dot" style={{
        width: 8, height: 8,
        background: '#e8c547',
        borderRadius: '50%',
        position: 'fixed', top: 0, left: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'difference',
        transition: 'transform 0.05s linear',
      }} />

      {/* Ring */}
      <div id="cursor-ring" style={{
        width: 36, height: 36,
        border: '1.5px solid #e8c547',
        borderRadius: '50%',
        position: 'fixed', top: 0, left: 0,
        pointerEvents: 'none',
        zIndex: 9998,
        mixBlendMode: 'difference',
        transition: 'width 0.3s, height 0.3s, border-color 0.3s',
      }} />
    </>
  )
}