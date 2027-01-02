import { useEffect, useRef } from 'react'

const STAR_COLORS = ['#7A4988', '#C95B82', '#D9A05B', '#4F7CAC', '#9D79BC', '#C8785D']

function drawFourPointStar(ctx, x, y, radius, color, alpha, enableGlow) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  if (enableGlow) {
    ctx.shadowColor = color
    ctx.shadowBlur = radius * 2.6
  }
  ctx.beginPath()
  const inner = radius * 0.34
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner
    const angle = (Math.PI / 4) * i
    const px = x + Math.cos(angle) * r
    const py = y + Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export default function CosmicPlaygroundBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    let width = window.innerWidth
    let height = window.innerHeight
    const isMobile = width < 768
    const enableGlow = !isMobile
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const starCount = isMobile ? 22 : 56
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.22 - 0.05,
      radius: i % 5 === 0 ? 4.6 + Math.random() * 3.2 : 1.8 + Math.random() * 2.2,
      isSparkle: i % 5 === 0,
      color: STAR_COLORS[i % STAR_COLORS.length],
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.022,
      baseAlpha: 0.35 + Math.random() * 0.42,
    }))

    const shootingStars = []
    let nextShootAt = performance.now() + 2000
    const pointer = { x: -9999, y: -9999, active: false }

    const handleMouseMove = (e) => {
      if (isCoarsePointer) return
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const handleMouseLeave = () => {
      pointer.active = false
    }

    window.addEventListener('resize', resize)
    if (!isCoarsePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      window.addEventListener('mouseleave', handleMouseLeave)
    }

    const renderFrame = (now) => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        if (!prefersReduced) {
          s.x += s.vx
          s.y += s.vy
          s.phase += s.speed

          if (pointer.active) {
            const dx = s.x - pointer.x
            const dy = s.y - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < 135 && dist > 1) {
              const force = (1 - dist / 135) * 0.8
              s.x += (dx / dist) * force
              s.y += (dy / dist) * force
            }
          }

          if (s.x < -12) s.x = width + 12
          if (s.x > width + 12) s.x = -12
          if (s.y < -12) s.y = height + 12
          if (s.y > height + 12) s.y = -12
        }

        const twinkle = prefersReduced ? 1 : 0.65 + Math.sin(s.phase) * 0.35
        const alpha = s.baseAlpha * twinkle

        if (s.isSparkle) {
          drawFourPointStar(ctx, s.x, s.y, s.radius, s.color, alpha, enableGlow)
        } else {
          ctx.save()
          ctx.globalAlpha = alpha
          ctx.fillStyle = s.color
          if (enableGlow) {
            ctx.shadowColor = s.color
            ctx.shadowBlur = s.radius * 2.5
          }
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }

        if (!prefersReduced && pointer.active && !isMobile) {
          const distToCursor = Math.hypot(s.x - pointer.x, s.y - pointer.y)
          if (distToCursor < 130) {
            ctx.save()
            ctx.strokeStyle = s.color
            ctx.globalAlpha = (1 - distToCursor / 130) * 0.22
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(s.x, s.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }

      if (!prefersReduced) {
        if (now >= nextShootAt) {
          shootingStars.push({
            x: Math.random() * width * 0.75,
            y: Math.random() * height * 0.35,
            vx: 9 + Math.random() * 5,
            vy: 4 + Math.random() * 3,
            life: 0,
            maxLife: 40,
            color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          })
          nextShootAt = now + (isMobile ? 4200 : 2800) + Math.random() * 3000
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i]
          st.x += st.vx
          st.y += st.vy
          st.life += 1

          const progress = st.life / st.maxLife
          const alpha = Math.sin(progress * Math.PI) * 0.85

          ctx.save()
          const grad = ctx.createLinearGradient(
            st.x,
            st.y,
            st.x - st.vx * 8,
            st.y - st.vy * 8
          )
          grad.addColorStop(0, st.color)
          grad.addColorStop(1, 'transparent')

          ctx.globalAlpha = alpha
          ctx.strokeStyle = grad
          ctx.lineWidth = 2.2
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(st.x, st.y)
          ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8)
          ctx.stroke()

          drawFourPointStar(ctx, st.x, st.y, 4.2, st.color, alpha, enableGlow)
          ctx.restore()

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1)
          }
        }
      }
    }

    if (prefersReduced) {
      renderFrame(performance.now())
      return () => {
        window.removeEventListener('resize', resize)
      }
    }

    let rafId = 0
    const loop = (now) => {
      renderFrame(now)
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      if (!isCoarsePointer) {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-purple-soft/75 blur-3xl" />
      <div className="absolute right-[-6rem] top-[14%] h-[26rem] w-[26rem] rounded-full bg-pink-soft/75 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-[22%] h-[24rem] w-[24rem] rounded-full bg-sky-soft/70 blur-3xl" />
      <div className="absolute bottom-[18%] right-[10%] h-[20rem] w-[20rem] rounded-full bg-butter-soft/65 blur-3xl" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
