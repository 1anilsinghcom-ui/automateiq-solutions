'use client'

import { useEffect, useRef } from 'react'

export function WaveField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce) and (min-width: 761px)').matches
    let width = 0
    let height = 0
    let frame = 0
    let pointerX = -1000
    let pointerY = -1000
    let time = 0
    let visible = true
    let lastFrame = 0
    let compact = false
    const points: { x: number; y: number; size: number; phase: number; opacity: number; kind: 'ring' | 'cloud' | 'star'; group: number; angle: number }[] = []

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = bounds.width
      height = bounds.height
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      points.length = 0
      const small = width < 700
      compact = small
      const ringRadius = Math.min(height * 0.49, width * (small ? 0.8 : 0.42))
      const centerY = height * (small ? 0.5 : 0.52)
      for (const [group, centerX] of [width * (small ? 0.2 : 0.27), width * (small ? 0.7 : 0.53)].entries()) {
        const ringCount = Math.round(Math.PI * 2 * ringRadius * (small ? 0.95 : 1.55))
        for (let index = 0; index < ringCount; index += 1) {
          const angle = (index / ringCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.013
          const radius = ringRadius + (Math.random() - 0.5) * (small ? 24 : 22)
          points.push({
            x: centerX + Math.cos(angle) * radius,
            y: centerY + Math.sin(angle) * radius,
            size: (small ? 1.05 : 0.85) + Math.random() * (small ? 1.25 : 1.05),
            phase: Math.random() * Math.PI * 2,
            opacity: (0.33 + Math.random() * 0.6) * (0.58 + 0.42 * (1 - Math.sin(angle)) / 2),
            kind: 'ring',
            group,
            angle,
          })
        }
      }
      const cloudRadius = ringRadius * 0.96
      const cloudCenterX = width * (small ? 1.12 : 0.79)
      const cloudCount = small ? 1900 : Math.min(6600, Math.round(width * height / 190))
      for (let index = 0; index < cloudCount; index += 1) {
        const angle = Math.random() * Math.PI * 2
        const radius = Math.sqrt(Math.random()) * cloudRadius
        points.push({
          x: cloudCenterX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          size: (small ? 0.75 : 0.48) + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          opacity: (0.18 + Math.random() * 0.72) * (0.28 + 0.72 * radius / cloudRadius),
          kind: 'cloud',
          group: 2,
          angle,
        })
      }
      for (let index = 0; index < (small ? 80 : 260); index += 1) {
        points.push({ x: Math.random() * width, y: Math.random() * height, size: 0.3 + Math.random() * 0.55, phase: 0, opacity: 0.12 + Math.random() * 0.26, kind: 'star', group: 3, angle: 0 })
      }
      if (reducedMotion) draw()
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      for (const point of points) {
        const pointerActive = pointerX >= 0
        const dx = pointerActive ? point.x - pointerX : 0
        const dy = pointerActive ? point.y - pointerY : 0
        const distance = pointerActive ? Math.hypot(dx, dy) : Infinity
        const influence = reducedMotion ? 0 : Math.max(0, 1 - distance / 260)
        const ripple = influence > 0 ? Math.sin(distance * 0.055 - time * 3) * influence * 27 : 0
        let autoX = 0
        let autoY = 0
        if (!reducedMotion && point.kind === 'ring') {
          const wave = Math.sin(point.angle * 5 - time * 1.65 + point.group) * (compact ? 12 : 8)
            + Math.sin(point.angle * 8 + time * 1.1 + point.group) * (compact ? 5 : 3)
          autoX = Math.cos(point.angle) * wave + Math.sin(time * 0.55 + point.group * 1.6) * (compact ? 15 : 9)
          autoY = Math.sin(point.angle) * wave + Math.cos(time * 0.48 + point.group * 1.4) * (compact ? 13 : 8)
        } else if (!reducedMotion && point.kind === 'cloud') {
          autoX = Math.sin(point.y * 0.013 + time * 1.25 + point.phase * 0.15) * (compact ? 10 : 7)
            + Math.sin(time * 0.55) * (compact ? 16 : 10)
          autoY = Math.cos(point.x * 0.012 - time * 1.05 + point.phase * 0.15) * (compact ? 10 : 7)
            + Math.cos(time * 0.48) * (compact ? 13 : 8)
        }
        const motion = 1 + influence * 1.4
        const px = point.x + autoX * motion + (influence > 0 && distance > 0 ? dx / distance * ripple : 0)
        const py = point.y + autoY * motion + (influence > 0 && distance > 0 ? dy / distance * ripple : 0)
        const alpha = Math.min(1, point.opacity + influence * 0.25)
        context.beginPath()
        const color = point.kind === 'star' ? '245, 247, 255' : point.kind === 'cloud' ? '115, 237, 167' : point.x < width * 0.48 ? '126, 194, 255' : '155, 243, 185'
        context.fillStyle = `rgba(${color}, ${alpha})`
        context.arc(px, py, point.size * (1 + influence * 0.4), 0, Math.PI * 2)
        context.fill()
      }
      if (!reducedMotion && visible) {
        time += 0.025
        frame = window.requestAnimationFrame(tick)
      }
    }

    const tick = (now: number) => {
      if (now - lastFrame < 30) { frame = window.requestAnimationFrame(tick); return }
      lastFrame = now
      draw()
    }

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect()
      pointerX = event.clientX - bounds.left
      pointerY = event.clientY - bounds.top
    }
    const onPointerLeave = () => { pointerX = -1000; pointerY = -1000 }
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (!touch) return
      const bounds = canvas.getBoundingClientRect()
      pointerX = touch.clientX - bounds.left
      pointerY = touch.clientY - bounds.top
    }
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible
      visible = entry.isIntersecting
      if (!visible) window.cancelAnimationFrame(frame)
      else if (!wasVisible && !reducedMotion) draw()
    })
    resize()
    if (!reducedMotion) draw()
    observer.observe(canvas)
    canvas.parentElement?.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.parentElement?.addEventListener('pointerdown', onPointerMove, { passive: true })
    canvas.parentElement?.addEventListener('pointerleave', onPointerLeave)
    canvas.parentElement?.addEventListener('touchstart', onTouchMove, { passive: true })
    canvas.parentElement?.addEventListener('touchmove', onTouchMove, { passive: true })
    canvas.parentElement?.addEventListener('touchend', onPointerLeave)
    canvas.parentElement?.addEventListener('touchcancel', onPointerLeave)
    window.addEventListener('resize', resize, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.parentElement?.removeEventListener('pointermove', onPointerMove)
      canvas.parentElement?.removeEventListener('pointerdown', onPointerMove)
      canvas.parentElement?.removeEventListener('pointerleave', onPointerLeave)
      canvas.parentElement?.removeEventListener('touchstart', onTouchMove)
      canvas.parentElement?.removeEventListener('touchmove', onTouchMove)
      canvas.parentElement?.removeEventListener('touchend', onPointerLeave)
      canvas.parentElement?.removeEventListener('touchcancel', onPointerLeave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas className="wave-canvas" ref={canvasRef} aria-hidden="true" />
}
