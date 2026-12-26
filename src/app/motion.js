import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, SplitText)
gsap.defaults({ duration: .6, ease: 'power3.out' })

// Every animation is added under this query, so a visitor who asks for less motion gets the finished page.
export const MOTION = '(prefers-reduced-motion: no-preference)'

export { Flip, ScrollTrigger, SplitText, gsap, useGSAP }
