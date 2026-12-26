// How each project appears: its client's own colours, and which screenshots stand in its tile.
// `tall` marks a second screenshot taken on an upright tablet. `centred` keeps the middle when a tile crops the first one.
// `size` is the first screenshot's size when it is not 1440 by 900, so the page does not jump when it loads.
export const projectLooks = {
  ims: { ground: '#2c5596', ink: '#ffffff', main: '/images/ims2.webp', size: [1200, 711], second: '/images/ims3.webp' },
  'court-avenue': { ground: '#d0f02c', ink: '#16121d', main: '/images/courtavenue1.webp', second: '/images/courtavenue2.webp', centred: true },
  casadelentes: { ground: '#f3b4c9', ink: '#16121d', main: '/images/casadelentes1.webp', second: '/images/casadelentes2.webp' },
  'receipt-booth': { ground: '#1b1a1d', ink: '#ffffff', main: '/images/receipt-booth1.webp', second: '/images/receipt-booth3.webp', tall: true, centred: true },
  'suntastic-website': { ground: '#1d6b45', ink: '#ffffff', main: '/images/suntastic-site1.webp', second: '/images/suntastic-site2.webp' },
  'easy-queue': { ground: '#1c1a9c', ink: '#ffffff' },
  'adzu-vp-cafeteria': { ground: '#ffd84a', ink: '#16121d' },
  fragscents: { ground: '#37472f', ink: '#ffffff', main: '/images/fragscents1.webp' },
  'project-silip': { ground: '#a9dcf5', ink: '#16121d' },
  'social-development-unit': { ground: '#cbc3f7', ink: '#16121d', main: '/images/sdu1.webp', size: [1600, 883], second: '/images/sdu2.webp', centred: true },
  'leo-rent-a-car': { ground: '#cf3237', ink: '#ffffff', main: '/images/leo1.webp', size: [1590, 797], second: '/images/leo2.webp', centred: true },
  'mujer-lgbtq': { ground: '#ff6db8', ink: '#16121d', main: '/images/lgbt1.webp', size: [1584, 873], second: '/images/lgbt2.webp', centred: true },
  'orsem-family-feud': { ground: '#58bdf5', ink: '#16121d', main: '/images/feud-game-figma.webp', size: [1642, 1024], second: '/images/feud-idle-figma.webp', centred: true },
}
