import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { MOTION, gsap } from '../../app/motion.js'
import Mark from '../brand/Mark.jsx'
import { markBox, markPieces } from '../brand/mark.js'
import { hilbert, portraitPose, readPortrait } from './portrait.js'
import { portraitSize } from './portraitPoints.js'

const UNIT = 236 // photo pixels in one world unit
const HEIGHT = portraitSize[1] / UNIT
const CAMERA = 5.25
const FIELD = 34
const VISIBLE = 2 * CAMERA * Math.tan(THREE.MathUtils.degToRad(FIELD / 2))
const MARK_DEPTH = .62
const AWAKE = 4500 // idle sway stops after this many milliseconds without input

const vertexShader = `
  attribute vec3 aMark;
  attribute vec3 aHue;
  attribute float aRadius;
  attribute float aWhite;
  attribute float aRandom;
  attribute float aOrder;
  uniform float uTime, uIdle, uActive, uPixels, uRatio, uMorph, uGather, uRipple, uForce, uMarkRadius;
  uniform vec2 uPointer, uTap;
  varying vec3 vColor;
  varying float vSize;
  varying float vAlpha;

  void main() {
    float start = aOrder * .28 + aRandom * .2;
    float travel = smoothstep(start, start + .52, uMorph);
    float loose = sin(travel * 3.14159);
    float heading = aRandom * 6.2832 + travel * 2.6;
    vec3 p = mix(position, aMark, travel);
    p += vec3(cos(heading), sin(heading), 1.1) * loose * (.1 + aRandom * .4);

    float arrival = smoothstep(aRandom * .45, aRandom * .45 + .55, uGather);
    p += vec3(cos(aRandom * 41.), sin(aRandom * 57.), aRandom * 2. - .6) * (1. - arrival) * 1.5;
    p.z += sin(uTime * .0014 + aRandom * 18.) * .012 * uIdle;

    float influence = (1. - smoothstep(0., .82, distance(p.xy, uPointer))) * uActive;
    p.xy += normalize(p.xy - uPointer + vec2(.001)) * influence * (.08 + aRandom * .1);
    p.z += influence * (.14 + aRandom * .18);

    vec2 fromTap = p.xy - uTap;
    float wave = exp(-pow((length(fromTap) - uRipple) / .24, 2.)) * uForce;
    p.xy += normalize(fromTap + vec2(.001)) * wave * .2;
    p.z += wave * .4;

    // The photo is cut off at the chest. Its last dots shrink away, so a turn never shows a straight edge.
    float hem = mix(smoothstep(0., .4, position.y + ${(HEIGHT / 2).toFixed(3)}), 1., travel);
    vec4 view = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * view;
    vSize = (2. * mix(aRadius, uMarkRadius, travel) * hem * uPixels + influence * .5) * uRatio * (${CAMERA.toFixed(2)} / -view.z);
    gl_PointSize = vSize + 2.;
    vColor = mix(mix(vec3(.086, .071, .114), vec3(1.), aWhite), aHue, smoothstep(.25, .75, travel));
    vAlpha = arrival * hem;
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
      if (piece) dots.push({ x: (x - centre[0]) * scale, y: (centre[1] - y) * scale, hue: piece.hue, order: hilbert(Math.round((x - markBox.x) * 3.8), Math.round((y - markBox.y) * 3.8)) })
    }
  }
  return { dots: dots.sort((a, b) => a.order - b.order), radius: spacing * scale * .4 }
}

function createDots() {
  const sets = readPortrait()
  const total = sets.reduce((sum, { x }) => sum + x.length, 0)
  const lattice = markLattice(total / 3)
  const columns = { position: 3, aMark: 3, aHue: 3, aRadius: 1, aWhite: 1, aRandom: 1, aOrder: 1 }
  const data = Object.fromEntries(Object.entries(columns).map(([name, size]) => [name, new Float32Array(total * size)]))
  let index = 0
  sets.forEach((set, white) => set.x.forEach((x, at) => {
    const order = at / set.x.length
    const target = lattice.dots[Math.floor(order * lattice.dots.length)]
    data.position.set([(x - portraitSize[0] / 2) / UNIT, (portraitSize[1] / 2 - set.y[at]) / UNIT, (set.depth[at] - 60) / UNIT], index * 3)
    data.aMark.set([target.x, target.y, (Math.random() - .5) * MARK_DEPTH], index * 3)
    data.aHue.set(target.hue, index * 3)
    data.aRadius[index] = set.radius[at] / UNIT
    data.aWhite[index] = white
    data.aRandom[index] = Math.random()
    data.aOrder[index] = order
    index += 1
  }))
  const geometry = new THREE.BufferGeometry()
  for (const [name, size] of Object.entries(columns)) geometry.setAttribute(name, new THREE.BufferAttribute(data[name], size))
  return { geometry, markRadius: lattice.radius }
}

// Clyde's face in ink and white dots. `pose` is written by the page's scroll timeline:
// `morph` moves the dots from the face to the mark, `turn` spins the figure while they travel.
export default function ParticlePortrait({ alt, pose }) {
  const host = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas.closest('section') ?? host.current
    const scroll = pose?.current ?? { morph: 0, turn: 0 }
    const motion = window.matchMedia(MOTION)
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      host.current.dataset.failed = ''
      return undefined
    }

    const { geometry, markRadius } = createDots()
    const uniform = Object.fromEntries(['uTime', 'uIdle', 'uActive', 'uPixels', 'uRatio', 'uMorph', 'uGather', 'uRipple', 'uForce', 'uMarkRadius'].map((name) => [name, { value: 0 }]))
    uniform.uPointer = { value: new THREE.Vector2() }
    uniform.uTap = { value: new THREE.Vector2() }
    uniform.uMarkRadius.value = markRadius
    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: uniform, transparent: true, depthTest: false, depthWrite: false })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    const scene = new THREE.Scene().add(points)
    const camera = new THREE.PerspectiveCamera(FIELD, 1, .1, 20)
    camera.position.z = CAMERA

    const pointer = { active: false, x: 0, y: 0 }
    const target = new THREE.Vector2()
    const anchors = [...host.current.querySelectorAll('i')]
    let boxes = []
    let size = { width: 1, height: 1 }
    let place = { x: 0, y: 0, height: 1 }
    let yaw = 0
    let pitch = 0
    let last = 0
    let awakeUntil = 0
    let visible = true

    // CSS decides where the face stands and where the mark lands. The camera follows those two boxes.
    const measure = () => {
      const frame = canvas.getBoundingClientRect()
      size = { width: frame.width || 1, height: frame.height || 1 }
      boxes = anchors.map((anchor) => {
        const box = anchor.getBoundingClientRect()
        return { x: box.left - frame.left + box.width / 2, y: box.top - frame.top + box.height / 2, height: box.height }
      })
      uniform.uRatio.value = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(uniform.uRatio.value)
      renderer.setSize(size.width, size.height, false)
      camera.aspect = size.width / size.height
    }

    const paint = () => {
      const settled = gsap.parseEase('power1.inOut')(scroll.morph)
      place = Object.fromEntries(['x', 'y', 'height'].map((key) => [key, gsap.utils.interpolate(boxes[0][key], boxes[1][key], settled)]))
      camera.setViewOffset(size.width, size.height, size.width / 2 - place.x, size.height / 2 - place.y, size.width, size.height)
      points.scale.setScalar(place.height / size.height * VISIBLE / HEIGHT)
      points.rotation.set(pitch, yaw + scroll.turn, 0)
      uniform.uPixels.value = place.height / HEIGHT
      uniform.uMorph.value = scroll.morph
      renderer.render(scene, camera)
    }

    const frame = () => {
      const now = performance.now()
      const elapsed = Math.min(now - last, 100) / (1000 / 60)
      const ease = (rate) => 1 - (1 - rate) ** elapsed
      last = now
      const awake = now < awakeUntil
      uniform.uTime.value = now
      uniform.uIdle.value += ((awake ? 1 : 0) - uniform.uIdle.value) * ease(.04)
      uniform.uActive.value += ((pointer.active ? 1 : 0) - uniform.uActive.value) * ease(.11)
      uniform.uPointer.value.lerp(target, ease(.14))
      const goal = portraitPose({ time: now, pointer, idle: uniform.uIdle.value })
      yaw += (goal.yaw - yaw) * ease(.075)
      pitch += (goal.pitch - pitch) * ease(.075)
      paint()
      if (!awake && uniform.uIdle.value < .004) gsap.ticker.remove(frame)
    }

    const sleep = () => gsap.ticker.remove(frame)
    const wake = () => {
      if (!visible) return
      if (!motion.matches) return paint()
      awakeUntil = performance.now() + AWAKE
      gsap.ticker.add(frame)
    }

    const locate = ({ clientX, clientY }) => {
      const bounds = canvas.getBoundingClientRect()
      const unit = place.height / HEIGHT
      return [(clientX - bounds.left - place.x) / unit, (place.y - clientY + bounds.top) / unit]
    }
    const onMove = (event) => {
      if (!motion.matches) return
      const [x, y] = locate(event)
      if (!pointer.active) uniform.uPointer.value.set(x, y)
      target.set(x, y)
      Object.assign(pointer, { active: true, x: x / 1.48, y: -y / 1.88 })
      wake()
    }
    const onLeave = () => {
      pointer.active = false
      wake()
    }
    const onTap = (event) => {
      if (!motion.matches || event.target.closest('a, button')) return
      uniform.uTap.value.set(...locate(event))
      gsap.fromTo(uniform.uRipple, { value: 0 }, { value: 4.2, duration: 1.2, ease: 'power2.out', overwrite: true })
      gsap.fromTo(uniform.uForce, { value: 1 }, { value: 0, duration: 1.2, ease: 'power2.in', overwrite: true })
      wake()
    }

    const resize = new ResizeObserver(() => { measure(); wake() })
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
      else sleep()
    })
    const settle = () => {
      uniform.uGather.value = 1
      onLeave()
    }

    measure()
    if (motion.matches) gsap.to(uniform.uGather, { value: 1, duration: 1.6, ease: 'power2.out' })
    else uniform.uGather.value = 1
    wake()
    resize.observe(canvas)
    viewport.observe(canvas)
    motion.addEventListener('change', settle)
    window.addEventListener('scroll', wake, { passive: true })
    stage.addEventListener('pointermove', onMove, { passive: true })
    stage.addEventListener('pointerleave', onLeave)
    stage.addEventListener('pointercancel', onLeave)
    stage.addEventListener('pointerdown', onTap)

    return () => {
      sleep()
      gsap.killTweensOf([uniform.uGather, uniform.uRipple, uniform.uForce])
      resize.disconnect()
      viewport.disconnect()
      motion.removeEventListener('change', settle)
      window.removeEventListener('scroll', wake)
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
    <i className="particle-portrait__face" />
    <i className="particle-portrait__mark"><Mark /></i>
  </div>
}
