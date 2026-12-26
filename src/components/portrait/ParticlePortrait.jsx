import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { MOTION, gsap } from '../../app/motion.js'
import { markBox, markPieces } from '../brand/mark.js'
import { createFigure, figureSize, hilbert } from './portrait.js'

const SPARKLES = 20_000
const [WIDTH, HEIGHT] = figureSize

// Lengths are in photo pixels. Everything stays on one flat plane.
const vertexShader = `
  attribute vec2 aMark;
  attribute vec3 aHue;
  attribute float aRandom;
  attribute float aOrder;
  uniform float uMorph, uActive, uRipple, uForce, uUnit, uRatio, uMarkRadius;
  uniform vec2 uPointer, uTap;
  varying vec3 vColor;
  varying float vSize;
  varying float vAlpha;

  void main() {
    float start = aOrder * .28 + aRandom * .2;
    float travel = smoothstep(start, start + .52, uMorph);
    float heading = aRandom * 6.2832 + travel * 2.6;
    vec2 p = mix(position.xy, aMark, travel);
    p += vec2(cos(heading), sin(heading)) * sin(travel * 3.14159) * (24. + aRandom * 94.);

    float near = (1. - smoothstep(0., 190., distance(p, uPointer))) * uActive;
    p += normalize(p - uPointer + .01) * near * (19. + aRandom * 24.);

    vec2 fromTap = p - uTap;
    float offWave = (length(fromTap) - uRipple) / 57.;
    p += normalize(fromTap + .01) * exp(-offWave * offWave) * uForce * 47.;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.);
    vSize = (2. * mix(.9 + aRandom * aRandom * 2., uMarkRadius, travel) * uUnit + near) * uRatio;
    gl_PointSize = vSize + 2.;
    vColor = mix(vec3(1.), aHue, smoothstep(.05, .55, travel));
    vAlpha = mix(.6 + aRandom * .4, 1., travel);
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

// A hex lattice of dots inside the mark, with the piece each dot belongs to.
function markLattice(count) {
  const pen = document.createElement('canvas').getContext('2d')
  const pieces = markPieces.map(({ color, path }) => ({ shape: new Path2D(path), hue: [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16) / 255) })).reverse()
  const scale = HEIGHT / markBox.height
  const centre = [markBox.x + markBox.width / 2, markBox.y + markBox.height / 2]
  const spacing = Math.sqrt(31_900 / count / .866)
  const dots = []
  for (let row = 0, y = markBox.y; y < markBox.y + markBox.height; row += 1, y += spacing * .866) {
    for (let x = markBox.x + (row % 2) * spacing / 2; x < markBox.x + markBox.width; x += spacing) {
      const piece = pieces.find(({ shape }) => pen.isPointInPath(shape, x, y))
      if (piece) dots.push({ at: [(x - centre[0]) * scale, (y - centre[1]) * scale], hue: piece.hue, order: hilbert(Math.round((x - markBox.x) * 3.8), Math.round((y - markBox.y) * 3.8)) })
    }
  }
  return { dots: dots.sort((a, b) => a.order - b.order), radius: spacing * scale * .4 }
}

function createSparkles() {
  const lattice = markLattice(SPARKLES / 3)
  const columns = { position: 3, aMark: 2, aHue: 3, aRandom: 1, aOrder: 1 }
  const data = Object.fromEntries(Object.entries(columns).map(([name, size]) => [name, new Float32Array(SPARKLES * size)]))
  createFigure(SPARKLES).forEach(([x, y], index) => {
    const order = index / SPARKLES
    const target = lattice.dots[Math.floor(order * lattice.dots.length)]
    data.position.set([x - WIDTH / 2, y - HEIGHT / 2], index * 3)
    data.aMark.set(target.at, index * 2)
    data.aHue.set(target.hue, index * 3)
    data.aRandom[index] = Math.random()
    data.aOrder[index] = order
  })
  const geometry = new THREE.BufferGeometry()
  for (const [name, size] of Object.entries(columns)) geometry.setAttribute(name, new THREE.BufferAttribute(data[name], size))
  return { geometry, markRadius: lattice.radius }
}

// Clyde's outline in flat sparkles. It stands still: only a pointer, a tap or the scroll moves it.
// The page's scroll timeline writes `pose.morph`: 0 is the figure, 1 is the mark.
export default function ParticlePortrait({ alt, pose }) {
  const host = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas.closest('section') ?? host.current
    const scroll = pose?.current ?? { morph: 0 }
    const motion = window.matchMedia(MOTION)
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
    } catch {
      return undefined // Without WebGL the name still stands on plain orange.
    }

    const { geometry, markRadius } = createSparkles()
    const uniform = Object.fromEntries(['uMorph', 'uActive', 'uRipple', 'uForce', 'uUnit', 'uRatio', 'uMarkRadius'].map((name) => [name, { value: 0 }]))
    uniform.uPointer = { value: new THREE.Vector2() }
    uniform.uTap = { value: new THREE.Vector2() }
    uniform.uMarkRadius.value = markRadius
    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: uniform, transparent: true, depthTest: false, depthWrite: false })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    const scene = new THREE.Scene().add(points)
    const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1)

    const anchors = [...host.current.querySelectorAll('i')]
    let boxes = []
    let stale = true

    // CSS decides where the figure stands and where the mark lands. The sparkles follow those two boxes.
    const measure = () => {
      const frame = canvas.getBoundingClientRect()
      boxes = anchors.map((anchor) => {
        const box = anchor.getBoundingClientRect()
        return { x: box.left - frame.left + box.width / 2, y: box.top - frame.top + box.height / 2, height: box.height }
      })
      uniform.uRatio.value = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(uniform.uRatio.value)
      renderer.setSize(frame.width || 1, frame.height || 1, false)
      camera.right = frame.width || 1
      camera.bottom = frame.height || 1
      camera.updateProjectionMatrix()
    }

    // Runs every frame but draws only when something changed.
    const paint = () => {
      if (!stale && scroll.morph === uniform.uMorph.value) return
      stale = false
      const { x, y, height } = gsap.utils.interpolate(boxes[0], boxes[1], gsap.parseEase('power1.inOut')(scroll.morph))
      uniform.uUnit.value = height / HEIGHT
      uniform.uMorph.value = scroll.morph
      points.position.set(x, y, 0)
      points.scale.setScalar(uniform.uUnit.value)
      renderer.render(scene, camera)
    }
    const draw = () => { stale = true }

    const pointer = uniform.uPointer.value
    const followX = gsap.quickTo(pointer, 'x', { duration: .45, onUpdate: draw })
    const followY = gsap.quickTo(pointer, 'y', { duration: .45, onUpdate: draw })
    const part = gsap.quickTo(uniform.uActive, 'value', { duration: .6, onUpdate: draw })
    let hovering = false

    const locate = ({ clientX, clientY }) => {
      const bounds = canvas.getBoundingClientRect()
      return [(clientX - bounds.left - points.position.x) / uniform.uUnit.value, (clientY - bounds.top - points.position.y) / uniform.uUnit.value]
    }
    const onMove = (event) => {
      if (!motion.matches) return
      const [x, y] = locate(event)
      followX(x, hovering ? undefined : x) // A new hover opens where the pointer is, not where it last was.
      followY(y, hovering ? undefined : y)
      if (!hovering) part(1)
      hovering = true
    }
    const onLeave = () => {
      hovering = false
      part(0)
    }
    const onTap = (event) => {
      if (!motion.matches || event.target.closest('a, button')) return
      uniform.uTap.value.set(...locate(event))
      gsap.fromTo(uniform.uRipple, { value: 0 }, { value: 990, duration: 1.2, ease: 'power2.out', overwrite: true, onUpdate: draw })
      gsap.fromTo(uniform.uForce, { value: 1 }, { value: 0, duration: 1.2, ease: 'power2.in', overwrite: true })
    }

    const resize = new ResizeObserver(() => { measure(); draw() })
    measure()
    gsap.ticker.add(paint)
    resize.observe(canvas)
    stage.addEventListener('pointermove', onMove, { passive: true })
    stage.addEventListener('pointerleave', onLeave)
    stage.addEventListener('pointercancel', onLeave)
    stage.addEventListener('pointerdown', onTap)

    return () => {
      gsap.ticker.remove(paint)
      gsap.killTweensOf([pointer, uniform.uActive, uniform.uRipple, uniform.uForce])
      resize.disconnect()
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      stage.removeEventListener('pointercancel', onLeave)
      stage.removeEventListener('pointerdown', onTap)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [pose])

  return <div className="particle-portrait" ref={host}>
    <span className="sr-only">{alt}</span>
    <canvas ref={canvasRef} aria-hidden="true" />
    <i className="particle-portrait__figure" />
    <i className="particle-portrait__mark" />
  </div>
}
