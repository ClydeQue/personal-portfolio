import { lazy } from 'react'

// A part the page can do without. If its file never arrives, nothing takes its place and the page stays up.
export const optional = (load) => lazy(() => load().catch(() => ({ default: () => null })))
