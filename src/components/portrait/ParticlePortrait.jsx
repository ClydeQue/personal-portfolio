import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { MOTION, gsap } from '../../app/motion.js'
import { createFigure, standIn } from './portrait.js'

const PARTICLES = 22_000
const CAMERA = 5.25
const FIELD = 34
const VISIBLE = 2 * CAMERA * Math.tan(THREE.MathUtils.degToRad(FIELD / 2))

const vertexShader = `
  attribute float aRandom;
  uniform float uActive, uRipple, uForce, uUnit, uRatio, uFloor;
  uniform vec2 uPointer, uTap;
  varying vec3 vColor;
  varying float vSize;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float near = (1. - smoothstep(0., .82, distance(p.xy, uPointer))) * uActive;
    p.xy += normalize(p.xy - uPointer + .001) * near * (.08 + aRandom * .1);
    p.z += near * (.14 + aRandom * .18);

    vec2 fromTap = p.xy - uTap;
    float offWave = (length(fromTap) - uRipple) / .24;
    p.xy += normalize(fromTap + .001) * exp(-offWave * offWave) * uForce * .2;

    vec4 view = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * view;
    vSize = ((.95 + aRandom * 1.1) * max(1., uUnit / 187.) + near * .8) * uRatio * (${CAMERA.toFixed(2)} / -view.z);
    gl_PointSize = vSize + 2.;

    float glow = .56 + aRandom * .44 + near * .38;
    vColor = mix(vec3(.42, .62, 1.), vec3(.95, .98, 1.), glow);
    // The body thins out into the dark, one particle after another.
    float rise = position.y - uFloor - aRandom * .55;
    vAlpha = min(glow, 1.) * smoothstep(0., .7, rise);
  }
`

const fragmentShader = `
  varying vec3 vColor;
  varying float vSize;
  varying float vAlpha;

  void main() {
    float reach = length(gl_PointCoord - .5) * (vSize + 2.);
    float alpha = clamp(vSize * .5 - reach + .5, 0., 1.) * vAlpha;
    if (alpha <= 0.) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`

function createParticles() {
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(createFigure(PARTICLES).flat()), 3))
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(Float32Array.from({ length: PARTICLES }, Math.random), 1))
  return geometry
}

// Clyde as loose particles, standing where the photo of the Professional view would be (`frame`).
// It rests until someone hovers over it or taps it.
export default function ParticlePortrait({ alt, frame }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas.closest('section')
    const motion = window.matchMedia(MOTION)
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
    } catch {
      return undefined // Without WebGL the name still stands on the dark page.
    }

    const uniform = Object.fromEntries(['uActive', 'uRipple', 'uForce', 'uUnit', 'uRatio', 'uFloor'].map((name) => [name, { value: 0 }]))
    uniform.uPointer = { value: new THREE.Vector2() }
    uniform.uTap = { value: new THREE.Vector2() }
    const geometry = createParticles()
    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: uniform, transparent: true, depthTest: false, depthWrite: false })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    const scene = new THREE.Scene().add(points)
    const camera = new THREE.PerspectiveCamera(FIELD, 1, .1, 20)
    camera.position.z = CAMERA

    const lean = { yaw: 0, pitch: 0 }
    let place
    let stale = true
    const draw = () => { stale = true }

    const measure = () => {
      const bounds = canvas.getBoundingClientRect()
      const { width = 1, height = 1 } = bounds
      const box = frame.current.getBoundingClientRect()
      place = standIn({ x: box.left - bounds.left, y: box.top - bounds.top, width: box.width, height: box.height })
      const floor = frame.current.parentElement.getBoundingClientRect().bottom - bounds.top
      uniform.uUnit.value = place.unit
      uniform.uFloor.value = Math.max((place.y - floor) / place.unit, -1.86)
      uniform.uRatio.value = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(uniform.uRatio.value)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.setViewOffset(width, height, width / 2 - place.x, height / 2 - place.y, width, height)
      points.scale.setScalar(place.unit / height * VISIBLE)
      draw()
    }

    // Runs every frame but draws only when something changed.
    const paint = () => {
      if (!stale) return
      stale = false
      points.rotation.set(lean.pitch, lean.yaw, 0)
      renderer.render(scene, camera)
    }

    const pointer = uniform.uPointer.value
    const followX = gsap.quickTo(pointer, 'x', { duration: .45, onUpdate: draw })
    const followY = gsap.quickTo(pointer, 'y', { duration: .45, onUpdate: draw })
    const part = gsap.quickTo(uniform.uActive, 'value', { duration: .6, onUpdate: draw })
    const turnX = gsap.quickTo(lean, 'pitch', { duration: .9, onUpdate: draw })
    const turnY = gsap.quickTo(lean, 'yaw', { duration: .9, onUpdate: draw })
    const limit = { yaw: gsap.utils.clamp(-.52, .52), pitch: gsap.utils.clamp(-.34, .34) }
    let hovering = false

    const locate = ({ clientX, clientY }) => {
      const bounds = canvas.getBoundingClientRect()
      return [(clientX - bounds.left - place.x) / place.unit, (place.y - clientY + bounds.top) / place.unit]
    }
    const isOver = ([x, y]) => Math.abs(x) < 1.7 && Math.abs(y) < 2
    const onMove = (event) => {
      if (!motion.matches) return
      const [x, y] = locate(event)
      if (!isOver([x, y])) return onLeave()
      followX(x, hovering ? undefined : x) // A new hover opens where the pointer is, not where it last was.
      followY(y, hovering ? undefined : y)
      turnX(limit.pitch(-y * .144))
      turnY(limit.yaw(x * .31))
      if (!hovering) part(1)
      hovering = true
    }
    const onLeave = () => {
      if (!hovering) return
      hovering = false
      part(0)
      turnX(0)
      turnY(0)
    }
    const onTap = (event) => {
      const at = locate(event)
      if (!motion.matches || !isOver(at) || event.target.closest('a, button')) return
      uniform.uTap.value.set(...at)
      gsap.fromTo(uniform.uRipple, { value: 0 }, { value: 4.2, duration: 1.2, ease: 'power2.out', overwrite: true, onUpdate: draw })
      gsap.fromTo(uniform.uForce, { value: 1 }, { value: 0, duration: 1.2, ease: 'power2.in', overwrite: true })
    }

    const resize = new ResizeObserver(measure)
    measure()
    gsap.ticker.add(paint)
    resize.observe(canvas)
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointercancel', onLeave)
    host.addEventListener('pointerdown', onTap)

    return () => {
      gsap.ticker.remove(paint)
      gsap.killTweensOf([pointer, lean, uniform.uActive, uniform.uRipple, uniform.uForce])
      resize.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointercancel', onLeave)
      host.removeEventListener('pointerdown', onTap)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [frame])

  return <div className="particle-portrait">
    <span className="sr-only">{alt}</span>
    <canvas ref={canvasRef} aria-hidden="true" />
  </div>
}
