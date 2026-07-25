import { useEffect, useRef } from 'react'

interface Point3D {
  x: number
  y: number
  z: number
  size: number
}

interface ProjectedPoint {
  x: number
  y: number
  z: number
  scale: number
  size: number
}

const createPoints = (count: number): Point3D[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = index * 2.399963
    const layer = ((index * 37) % 100) / 100
    const radius = 110 + layer * 290

    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle * 0.72) * (90 + layer * 175),
      z: (layer - 0.5) * 520,
      size: 0.8 + (index % 4) * 0.42,
    }
  })

export default function SpatialBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
    const lowPower = navigator.hardwareConcurrency <= 4 || deviceMemory <= 4
    const points = createPoints(lowPower ? 18 : 30)
    const connections = points.flatMap((_, index) => [
      [index, (index + 3) % points.length],
      ...(index % 3 === 0 ? [[index, (index + 8) % points.length]] : []),
    ])

    let width = 0
    let height = 0
    let frame = 0
    let pointerX = 0
    let pointerY = 0
    let targetPointerX = 0
    let targetPointerY = 0
    let isVisible = true

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.max(1, Math.round(width * pixelRatio))
      canvas.height = Math.max(1, Math.round(height * pixelRatio))
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const project = (point: Point3D, time: number): ProjectedPoint => {
      const rotationY = reduceMotion ? 0.32 : time * 0.000055 + pointerX * 0.16
      const rotationX = -0.12 + pointerY * 0.09
      const cosY = Math.cos(rotationY)
      const sinY = Math.sin(rotationY)
      const cosX = Math.cos(rotationX)
      const sinX = Math.sin(rotationX)
      const rotatedX = point.x * cosY - point.z * sinY
      const rotatedZ = point.x * sinY + point.z * cosY
      const rotatedY = point.y * cosX - rotatedZ * sinX
      const depth = rotatedZ * cosX + point.y * sinX
      const perspective = 720
      const scale = perspective / (perspective + depth + 420)

      return {
        x: width * 0.62 + rotatedX * scale,
        y: height * 0.47 + rotatedY * scale,
        z: depth,
        scale,
        size: point.size,
      }
    }

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height)
      pointerX += (targetPointerX - pointerX) * 0.035
      pointerY += (targetPointerY - pointerY) * 0.035

      const projected = points.map((point) => project(point, time))

      context.lineWidth = 0.65
      for (const [fromIndex, toIndex] of connections) {
        const from = projected[fromIndex]
        const to = projected[toIndex]
        const averageDepth = (from.z + to.z) / 2
        const opacity = Math.max(0.025, Math.min(0.16, 0.12 - averageDepth / 7000))
        const gradient = context.createLinearGradient(from.x, from.y, to.x, to.y)
        gradient.addColorStop(0, `rgba(104, 176, 255, ${opacity})`)
        gradient.addColorStop(1, `rgba(220, 230, 242, ${opacity * 0.45})`)
        context.strokeStyle = gradient
        context.beginPath()
        context.moveTo(from.x, from.y)
        context.lineTo(to.x, to.y)
        context.stroke()
      }

      projected
        .sort((a, b) => b.z - a.z)
        .forEach((point, index) => {
          const alpha = Math.max(0.12, Math.min(0.74, 0.54 - point.z / 1200))
          const radius = Math.max(0.8, point.size * point.scale)
          context.fillStyle =
            index % 5 === 0
              ? `rgba(122, 188, 255, ${alpha})`
              : `rgba(210, 222, 236, ${alpha * 0.72})`
          context.beginPath()
          context.arc(point.x, point.y, radius, 0, Math.PI * 2)
          context.fill()

          if (index % 7 === 0) {
            context.strokeStyle = `rgba(90, 164, 245, ${alpha * 0.18})`
            context.beginPath()
            context.arc(point.x, point.y, radius * 4.5, 0, Math.PI * 2)
            context.stroke()
          }
        })

      if (!reduceMotion && isVisible) frame = window.requestAnimationFrame(draw)
    }

    const handlePointer = (event: PointerEvent) => {
      targetPointerX = event.clientX / window.innerWidth - 0.5
      targetPointerY = event.clientY / window.innerHeight - 0.5
    }

    const handleVisibility = () => {
      isVisible = !document.hidden
      if (isVisible && !reduceMotion) {
        window.cancelAnimationFrame(frame)
        frame = window.requestAnimationFrame(draw)
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    window.addEventListener('pointermove', handlePointer, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    resize()
    draw()

    return () => {
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', handlePointer)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <div className="spatial-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="spatial-backdrop__grid" />
      <div className="spatial-backdrop__core" />
      <div className="spatial-backdrop__halo spatial-backdrop__halo--one" />
      <div className="spatial-backdrop__halo spatial-backdrop__halo--two" />
    </div>
  )
}
