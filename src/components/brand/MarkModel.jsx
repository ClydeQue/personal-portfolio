import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { MOTION, gsap } from '../../app/motion.js'
import { markBox, markPieces } from './mark.js'

const DEPTH = 58
// Where each piece goes when the mark comes apart: x, y, z, then its turn around x and y.
const apart = { orange: [-74, 14, 40, .3, -.7], cyan: [58, 62, -30, -.5, .6], magenta: [62, -58, 30, .6, .5], violet: [58, 2, 120, .3, -.3] }

function solid({ color, path }) {
  const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  outline.setAttribute('d', path)
  const length = outline.getTotalLength()
  const shape = new THREE.Shape(Array.from({ length: 420 }, (_, index) => {
    const { x, y } = outline.getPointAtLength(length * index / 420)
    return new THREE.Vector2(x - markBox.x - markBox.width / 2, markBox.y + markBox.height / 2 - y)
  }))
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false })
  geometry.translate(0, 0, -DEPTH / 2)
  // The face keeps the exact logo colour. Only the thickness takes light.
  const side = new THREE.Color(color).multiplyScalar(.72)
  return new THREE.Mesh(geometry, [new THREE.MeshBasicMaterial({ color }), new THREE.MeshLambertMaterial({ color: side })])
}

// The mark as four solid pieces. It turns with the scroll and the pointer, and `open` takes it apart.
export default function MarkModel({ open }) {
  const canvasRef = useRef(null)
  const sceneRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas.parentElement
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    } catch {
      return undefined
    }
    host.dataset.solid = ''

    const model = new THREE.Group()
    const pieces = markPieces.map((piece) => solid(piece))
    pieces[3].scale.z = 1.012 // The overlap sits a hair proud of the two arcs it belongs to.
    model.add(...pieces)
    const light = new THREE.DirectionalLight('#ffffff', 2.6)
    light.position.set(-3, 5, 6)
    const scene = new THREE.Scene().add(model, light, new THREE.AmbientLight('#ffffff', 1.5))
    const camera = new THREE.PerspectiveCamera(26, 1, 1, 4000)
    camera.position.z = 980

    const paint = () => renderer.render(scene, camera)
    const resize = new ResizeObserver(() => {
      const { width, height } = canvas.getBoundingClientRect()
      if (!width) return
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      paint()
    })
    resize.observe(canvas)

    const rest = { x: .16, y: -.42 }
    const spin = { value: 0 }
    const lean = { x: 0, y: 0 }
    const pose = () => {
      model.rotation.set(rest.x + lean.x, rest.y + spin.value + lean.y, 0)
      paint()
    }
    pose()
    sceneRef.current = { pieces, paint }

    const media = gsap.matchMedia()
    media.add(MOTION, () => {
      gsap.fromTo(spin, { value: -Math.PI * 1.15 }, { value: 0, ease: 'none', onUpdate: pose, scrollTrigger: { trigger: host, start: 'top bottom', end: 'clamp(center 55%)', scrub: .7 } })
      const turnX = gsap.quickTo(lean, 'x', { duration: .7, onUpdate: pose })
      const turnY = gsap.quickTo(lean, 'y', { duration: .7, onUpdate: pose })
      const follow = ({ clientX, clientY }) => {
        const box = host.getBoundingClientRect()
        turnX(((clientY - box.top) / box.height - .5) * .9)
        turnY(((clientX - box.left) / box.width - .5) * 1.5)
      }
      const release = () => { turnX(0); turnY(0) }
      host.addEventListener('pointermove', follow)
      host.addEventListener('pointerleave', release)
      return () => {
        host.removeEventListener('pointermove', follow)
        host.removeEventListener('pointerleave', release)
      }
    })

    return () => {
      media.revert()
      resize.disconnect()
      sceneRef.current = null
      delete host.dataset.solid
      for (const { geometry, material } of pieces) {
        geometry.dispose()
        material.forEach((item) => item.dispose())
      }
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    if (!sceneRef.current) return undefined
    const { pieces, paint } = sceneRef.current
    const moving = window.matchMedia(MOTION).matches
    const move = gsap.timeline({ onUpdate: paint, onComplete: paint, defaults: { duration: moving ? .9 : 0, ease: open ? 'power4.out' : 'back.out(1.3)', overwrite: 'auto' } })
    markPieces.forEach(({ id }, index) => {
      const [x, y, z, turnX, turnY] = open ? apart[id] : [0, 0, 0, 0, 0]
      move.to(pieces[index].position, { x, y, z }, 0).to(pieces[index].rotation, { x: turnX, y: turnY }, 0)
    })
    return () => move.kill()
  }, [open])

  return <canvas ref={canvasRef} aria-hidden="true" />
}
