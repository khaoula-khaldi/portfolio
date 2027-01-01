import { useEffect, useRef } from 'react'

const PHI = (1 + Math.sqrt(5)) / 2

// 12 vertices of a regular icosahedron normalized to unit sphere
const RAW_VERTICES = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z)
  return [x / len, y / len, z / len]
})

// 30 edges of an icosahedron
const EDGES = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
]

const VERTEX_COLORS = ['#7C3AED', '#EC4899', '#FF6B35', '#0EA5E9', '#FACC15', '#8B5CF6']

function rotatePoint([x, y, z], ax, ay, az) {
  // Rotate around X
  const cosX = Math.cos(ax)
  const sinX = Math.sin(ax)
  const y1 = y * cosX - z * sinX
  const z1 = y * sinX + z * cosX

  // Rotate around Y
  const cosY = Math.cos(ay)
  const sinY = Math.sin(ay)
  const x2 = x * cosY + z1 * sinY
  const z2 = -x * sinY + z1 * cosY

  // Rotate around Z
  const cosZ = Math.cos(az)
  const sinZ = Math.sin(az)
  const x3 = x2 * cosZ - y1 * sinZ
  const y3 = x2 * sinZ + y1 * cosZ

  return [x3, y3, z2]
}

export default function Interactive3DOrb({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let size = canvas.clientWidth || 260
    const resize = () => {
      size = canvas.clientWidth || 260
      canvas.width = Math.floor(size * dpr)
      canvas.height = Math.floor(size * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    // Orbiting 3D particles
    const orbiters = Array.from({ length: 18 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 18,
      tilt: (i % 3) * 0.55 - 0.5,
      radius: 1.24 + (i % 3) * 0.1,
      speed: 0.012 + (i % 4) * 0.004,
      color: VERTEX_COLORS[i % VERTEX_COLORS.length],
      size: 2.2 + (i % 3) * 0.9,
    }))

    let angleX = 0.4
    let angleY = 0.2
    let angleZ = 0.1
    let velX = 0.0055
    let velY = 0.0085
    let dragging = false
    let lastPointer = { x: 0, y: 0 }

    const onPointerDown = (e) => {
      dragging = true
      lastPointer = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - lastPointer.x
      const dy = e.clientY - lastPointer.y
      velY = dx * 0.004
      velX = dy * 0.004
      angleY += dx * 0.01
      angleX += dy * 0.01
      lastPointer = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = () => {
      dragging = false
    }

    window.addEventListener('resize', resize)
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    const drawFrame = () => {
      ctx.clearRect(0, 0, size, size)

      const cx = size / 2
      const cy = size / 2
      const scale = size * 0.29
      const cameraDist = 3.6

      if (!prefersReduced && !dragging) {
        angleX += velX
        angleY += velY
        angleZ += 0.002
        // Gently ease back to idle spin speed
        velX += (0.0055 - velX) * 0.03
        velY += (0.0085 - velY) * 0.03
      }

      // Project vertices
      const projected = RAW_VERTICES.map((v, i) => {
        const [rx, ry, rz] = rotatePoint(v, angleX, angleY, angleZ)
        const perspective = cameraDist / (cameraDist - rz)
        return {
          x: cx + rx * scale * perspective,
          y: cy + ry * scale * perspective,
          z: rz,
          perspective,
          color: VERTEX_COLORS[i % VERTEX_COLORS.length],
        }
      })

      // Draw edges sorted by depth
      const sortedEdges = EDGES.map(([a, b]) => ({
        a: projected[a],
        b: projected[b],
        depth: (projected[a].z + projected[b].z) / 2,
      })).sort((e1, e2) => e1.depth - e2.depth)

      for (const edge of sortedEdges) {
        const alpha = 0.2 + ((edge.depth + 1) / 2) * 0.55
        const grad = ctx.createLinearGradient(edge.a.x, edge.a.y, edge.b.x, edge.b.y)
        grad.addColorStop(0, edge.a.color)
        grad.addColorStop(1, edge.b.color)

        ctx.save()
        ctx.globalAlpha = alpha
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.4 + ((edge.depth + 1) / 2) * 1.1
        ctx.beginPath()
        ctx.moveTo(edge.a.x, edge.a.y)
        ctx.lineTo(edge.b.x, edge.b.y)
        ctx.stroke()
        ctx.restore()
      }

      // Collect vertices + orbiting particles for depth-sorted rendering
      const nodes = projected.map((p) => ({
        x: p.x,
        y: p.y,
        z: p.z,
        r: 4.2 * p.perspective,
        color: p.color,
        isVertex: true,
      }))

      for (const orb of orbiters) {
        if (!prefersReduced) orb.angle += orb.speed
        const ox = Math.cos(orb.angle) * orb.radius
        const oz = Math.sin(orb.angle) * orb.radius
        const oy = Math.sin(orb.angle * 2) * 0.25
        const [rx, ry, rz] = rotatePoint([ox, oy, oz], orb.tilt + angleX * 0.3, angleY * 0.3, 0)
        const perspective = cameraDist / (cameraDist - rz)
        nodes.push({
          x: cx + rx * scale * perspective,
          y: cy + ry * scale * perspective,
          z: rz,
          r: orb.size * perspective,
          color: orb.color,
          isVertex: false,
        })
      }

      nodes.sort((n1, n2) => n1.z - n2.z)

      for (const n of nodes) {
        const alpha = 0.4 + ((n.z + 1.4) / 2.8) * 0.6
        ctx.save()
        ctx.globalAlpha = Math.max(0.25, Math.min(1, alpha))
        ctx.fillStyle = n.color
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()

        if (n.isVertex) {
          ctx.fillStyle = '#FFF9F0'
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r * 0.38, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
    }

    if (prefersReduced) {
      drawFrame()
      return () => {
        window.removeEventListener('resize', resize)
      }
    }

    let rafId = 0
    const loop = () => {
      drawFrame()
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-label="Objet géométrique 3D interactif — glisser pour faire pivoter"
      title="Glissez pour faire pivoter la forme 3D"
      className={`cursor-grab touch-none active:cursor-grabbing ${className}`}
    />
  )
}
