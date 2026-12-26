import { useRef } from 'react'
import { MOTION, SplitText, gsap, useGSAP } from '../../app/motion.js'

// The title of a page rises line by line, once, when the page opens.
export default function PageTitle({ children, ...props }) {
  const title = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      SplitText.create(title.current, {
        type: 'lines', mask: 'lines', linesClass: 'title-line', autoSplit: true,
        onSplit: ({ lines }) => gsap.from(lines, { yPercent: 120, duration: .8, stagger: .09 }),
      })
    })
  }, { scope: title })
  return <h1 ref={title} {...props}>{children}</h1>
}
