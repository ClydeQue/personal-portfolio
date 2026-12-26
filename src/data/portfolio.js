import { githubActivity } from './githubActivity.js'
import { personalTechGroups, professionalTechGroups } from './techStack.js'

const deepFreeze = (value) => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    Object.values(value).forEach(deepFreeze)
  }
  return value
}

const projects = [
  {
    slug: 'ims', group: 'client', title: 'Inventory Management System', period: 'Jun 2026–Present', category: 'Business application',
    company: 'Mi Cosas Suntastic, Zamboanga City', companyUrl: 'https://www.facebook.com/p/Suntastic-Zambo-100063914957141/', logo: '/images/suntastic-logo.webp',
    summary: 'An inventory system for Mi Cosas Suntastic that tracks solar sales, product items, receipt batches, and supplier and customer repayments in one centralized database shared by Admin and Clerk.',
    role: 'Full-stack developer',
    responsibilities: [
      'I built the solar sales, product item, and receipt batch tracking, from receiving stock to recording each sale.',
      'I built the ledgers for supplier repayments and customer collections, so every balance shows how it changed.',
      'I set up one centralized database that Admin and Clerk both work from, with the API enforcing what each role can see and do.',
      'I work on the cloud infrastructure, private media, automated checks, and deployment workflows.',
    ],
    technologies: ['C#', 'ASP.NET Core', 'EF Core', 'Next.js', 'React', 'TypeScript', 'TanStack Query', 'PostgreSQL', 'CockroachDB', 'Cloud Run', 'Cloudflare Workers', 'Cloudflare R2', 'Docker', 'GitHub Actions'],
    bodySections: [
      { heading: 'The problem', points: [
        'Mi Cosas Suntastic sells solar sets, panels, inverters, and batteries in Zamboanga City.',
        'Sales, stock, and balances lived in separate records, so nobody had one true count.',
        'Goal: one system that shows where every item moved and how every balance changed.',
      ] },
      { heading: 'Who uses it', points: [
        'Admin: products, supplier receipts, customer and installer projects, company-wide reports.',
        'Clerk: fixed-price solar part sales from dedicated sales screens.',
        'Both roles share one centralized database. The API decides what each role sees.',
      ] },
      { heading: 'Batches and ledgers', points: [
        'Each supplier receipt is a batch with its own quantity and unit cost.',
        'Profit stays correct even when a later delivery costs more.',
        'Supplier repayments and customer collections run on separate append-only ledgers.',
        'Operation IDs make retries safe, so a payment is never recorded twice.',
      ] },
      { heading: 'Architecture', points: [
        'Modular ASP.NET Core API with EF Core. The API is the only database writer.',
        'Next.js dashboard behind a same-origin backend-for-frontend.',
        'Dashboard on Cloudflare Workers, API on Google Cloud Run, media on Cloudflare R2.',
        'Bounded queries, cursor pagination, and TanStack Query keep screens fast without polling.',
      ] },
    ],
    cover: '/images/ims1.webp', gallery: ['/images/ims1.webp', '/images/ims2.webp', '/images/ims3.webp'],
    externalLabel: 'Visit Suntastic Zambo', relatedSlugs: ['suntastic-website', 'court-avenue'],
  },
  {
    slug: 'court-avenue', group: 'client', title: 'Court Avenue ZC', period: 'Sep 2026', category: 'Client booking platform',
    company: 'Court Avenue, Zamboanga City',
    logo: '/images/court-avenue-badge.webp',
    summary: 'A pickleball court booking site for a three-court venue in Zamboanga City, with live open times, GCash receipt uploads, and owner approval.',
    role: 'Freelance full-stack developer and interface designer',
    responsibilities: [
      'I designed and built the booking flow: pick a court and your hours, sign in to hold them, pay with GCash, then get confirmed.',
      'I built the owner side, where the venue reviews uploaded receipts and approves or declines each booking.',
      'I set up email sign-in and booking emails, so players never need a password.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'Resend'],
    bodySections: [
      { heading: 'The problem', points: [
        'Court Avenue runs three pickleball courts in Zamboanga City.',
        'Bookings went through chat, so double bookings and missed messages were common.',
        'Goal: players see open hours and book one-hour slots on their own.',
      ] },
      { heading: 'How a booking works', points: [
        'Pick a court, a day, and back-to-back hours.',
        'Sign in to hold the slots while paying, so nobody else takes them.',
        'Pay through the venue\'s GCash QR and upload the receipt.',
        'The owner approves, and the player gets a confirmation email.',
      ] },
      { heading: 'Decisions', points: [
        'Email one-time codes instead of Google sign-in.',
        'Why: most players open the link inside Messenger or Instagram, where Google sign-in is refused.',
        'Slots are held before the QR is shown, so payment never races another player.',
      ] },
      { heading: 'Architecture', points: [
        'One Cloudflare Worker serves the React app and the Hono API.',
        'Cloudflare D1 stores courts, slots, and bookings.',
        'Resend sends sign-in codes and booking emails from the venue\'s own domain.',
      ] },
    ],
    cover: '/images/courtavenue1.webp', gallery: ['/images/courtavenue1.webp', '/images/courtavenue2.webp', '/images/courtavenue3.webp', '/images/courtavenue4.webp'],
    externalUrl: 'https://courtavenuezc.com', relatedSlugs: ['casadelentes', 'ims'],
  },
  {
    slug: 'suntastic-website', group: 'client', title: 'Suntastic Zambo Website & Portfolio', period: 'Nov–Dec 2026', category: 'Client website',
    company: 'Mi Cosas Suntastic, Zamboanga City', logo: '/images/suntastic-logo.webp',
    summary: 'The public website and installation portfolio of Suntastic Zambo, a solar supplier and installer in Zamboanga City. It shows their real jobs with photos and system details, plus a catalog of the equipment they sell.',
    role: 'Freelance web developer and interface designer',
    responsibilities: [
      'I designed and built the whole site: home, products, solar installation, our work, about, and contact.',
      'I built the portfolio from their Facebook posts. Each job has its own page with photos and the location, plus the system details when we had them.',
      'I connected the product pages to the catalog published from their inventory system.',
    ],
    technologies: ['Astro', 'Tailwind CSS', 'TypeScript', 'Cloudflare Workers', 'Cloudflare R2', 'Remotion'],
    bodySections: [
      { heading: 'The problem', points: [
        'Suntastic Zambo sells and installs solar panels, inverters, and batteries.',
        'Their work only lived on Facebook, so it was hard to show a new customer what they had done.',
        'Goal: a fast site that shows the products and the real jobs, then sends people to contact the shop.',
      ] },
      { heading: 'The portfolio', points: [
        '30 posts as of December 2026: 20 installations, 7 supply and delivery jobs, and 3 events.',
        'The installations include homes, a school, a parish, a resort, a pharmacy, and a municipal hall in Sulu.',
        'System sizes go from 8 kW to 36 kW. One example is Unique Progress Academy: 30 kW, grid-tied, with 73 bifacial panels.',
        'Every post links back to the original on Facebook.',
      ] },
      { heading: 'Products and contact', points: [
        '86 products in six groups: panels, inverters, batteries, mounting, breakers, and cables. Prices are on inquiry.',
        'Every page leads to one contact page with the main office, the store, and the phone number.',
        'The base text size is 18 px, because many of their customers are 50 and older.',
      ] },
      { heading: 'Architecture', points: [
        'Astro builds most pages ahead of time, and a Cloudflare Worker serves them.',
        'Product pages read the catalog published from the inventory system. If storage is down, they use a copy bundled with the site.',
        'Remotion renders the looping hero video from photos of their own rooftop installations.',
        'Search setup covers the sitemap, share images, and structured data for the business.',
      ] },
    ],
    cover: '/images/suntastic-site1.webp', gallery: ['/images/suntastic-site1.webp', '/images/suntastic-site2.webp', '/images/suntastic-site3.webp', '/images/suntastic-site4.webp'],
    galleryAlt: ['Suntastic Zambo home page with a school rooftop installation', 'Installations board with photos, locations, and system sizes', 'Job page for the 30 kW system at Unique Progress Academy', 'Products page for solar panels, inverters, and batteries'],
    externalUrl: 'https://suntasticzc.com', relatedSlugs: ['ims', 'court-avenue'],
  },
  {
    slug: 'casadelentes', group: 'client', title: 'Casadelentes ZC', period: 'Sep 2026', category: 'Client booking platform',
    company: 'Casadelentes ZC, Zamboanga City',
    logo: '/images/casadelentes-mark.webp',
    summary: 'A camera rental site for a Zamboanga City shop, with a catalog of four cameras, date requests, and an owner dashboard.',
    role: 'Freelance full-stack developer and interface designer',
    responsibilities: [
      'I designed and built the catalog, the camera comparison, and the rental request flow.',
      'I built the owner dashboard, where the shop edits cameras, rates, and copy without a code change.',
      'I prepared the product photos and video and serve them from a Cloudflare R2 CDN.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2'],
    bodySections: [
      { heading: 'The problem', points: [
        'Casadelentes rents cameras by the day in Zamboanga City.',
        'Fleet: Canon G7X Mark III, DJI Osmo Pocket 3, Fujifilm Instax Mini Evo, DJI Osmo Action 5.',
        'Renters asked the same questions in chat: which camera, which dates, how much.',
      ] },
      { heading: 'How renting works', points: [
        'Browse the catalog, or answer "which one is for me?" to get a match.',
        'Check the dates and send a request.',
        'The owner calls to arrange pickup. Rates are per rental day, with 24 hours notice.',
      ] },
      { heading: 'Owner tools', points: [
        'The catalog lives in the database, not in code.',
        'The owner edits cameras, wording, and rates from the dashboard.',
        'Every owner route is checked on the server.',
      ] },
      { heading: 'Architecture', points: [
        'One Cloudflare Worker serves the React app and the Hono API.',
        'Cloudflare D1 stores the catalog and requests.',
        'Product photos and video are served from R2 through the shop\'s own CDN domain.',
      ] },
    ],
    cover: '/images/casadelentes1.webp', gallery: ['/images/casadelentes1.webp', '/images/casadelentes2.webp', '/images/casadelentes3.webp', '/images/casadelentes4.webp'],
    externalUrl: 'https://casadelenteszc.com', relatedSlugs: ['court-avenue', 'ims'],
  },
  {
    slug: 'receipt-booth', group: 'client', title: 'The Receipt Photobooth by Lia', period: 'Dec 2026', category: 'Event photobooth app',
    company: 'The Receipt Photobooth by Lia', logo: '/images/receipt-booth-mark.webp',
    summary: 'A photobooth that runs on an Android tablet and prints black-and-white photo strips on an 80 mm thermal receipt printer, with an attendant mode for prices, shifts, and sales.',
    role: 'Freelance developer and interface designer',
    responsibilities: [
      'I built the guest flow: tap the cover, pick an option and a strip design, pose for the countdown, then print.',
      'I built the attendant side on the same tablet, so the owner can start shifts, set prices, and void or reprint a strip.',
      'I built the admin site, where the owner sees sales by day, exports CSV, and designs the strips.',
      'I made it work offline, so a weak venue signal never stops a print.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'PWA', 'ESC/POS', 'WebUSB', 'Cloudflare Pages', 'Cloudflare D1', 'Playwright'],
    bodySections: [
      { heading: 'The problem', points: [
        'Lia runs a receipt-style photobooth at events.',
        'She needed a booth that runs on one tablet and a cheap thermal printer, not a full photobooth rig.',
        'Every print is money, so each one needs a record.',
      ] },
      { heading: 'How a session works', points: [
        'Guests tap the cover, choose a strip or a grid, and pick a design.',
        'The camera counts down beside the lens, then shows the shots for review.',
        'The strip prints line by line, and a QR code opens a colour copy online.',
      ] },
      { heading: 'Attendant and admin', points: [
        'The attendant mode is PIN-locked on the same tablet: shifts, prices, voids, and reprints.',
        'The admin site shows sales by date range, shifts, overtime, and designs, with CSV export.',
        'The tablet syncs to the server every few seconds and keeps everything while offline.',
      ] },
      { heading: 'Architecture', points: [
        'Plain HTML, CSS, and ES modules, installed as a PWA. No framework and no bundler.',
        'Printing goes through WebUSB with raw ESC/POS raster bytes.',
        'Cloudflare Pages hosts the booth and its server, with D1 for sales and designs.',
        'A Playwright run covers the whole flow with a fake camera and a fake USB printer.',
      ] },
    ],
    cover: '/images/receipt-booth1.webp', gallery: ['/images/receipt-booth1.webp', '/images/receipt-booth2.webp', '/images/receipt-booth3.webp'],
    galleryAlt: ['Receipt Photobooth by Lia cover screen', 'Strip printing screen', 'Attendant sales screen'],
    relatedSlugs: ['court-avenue', 'casadelentes'],
  },
  {
    slug: 'easy-queue', group: 'university', title: 'Easy Queue', period: 'Aug 2026–Present', category: 'Queue management system',
    company: 'Ateneo de Zamboanga University', logo: '/images/adzu-logo.webp',
    notice: 'In development. Not yet released on the school network.',
    summary: 'A same-day queue system for Ateneo de Zamboanga University offices. Students join the line for a specific window at Finance, Registrar, or Infirmary, and each window runs its own queue.',
    role: 'System developer',
    responsibilities: [
      'I built the visitor flow: sign in with an email code, pick an office window, and follow the ticket live.',
      'I built the clerk counter and the office admin views for calling, serving, and managing each line.',
      'I rebuilt the backend in Go with PostgreSQL as the only source of queue order and ticket state.',
      'I wrote the checks, browser tests, load benchmark, and release rehearsal for the campus server.',
    ],
    technologies: ['Go', 'PostgreSQL', 'React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Server-sent events', 'Nginx', 'Docker'],
    bodySections: [
      { heading: 'The problem', points: [
        'Students line up in person at Finance, Registrar, and Infirmary windows.',
        'One long physical line hides which window is free and how long the wait is.',
        'Goal: every window keeps its own line, and students wait wherever they want.',
      ] },
      { heading: 'Who uses it', points: [
        'Visitor: joins a window\'s line and watches the ticket update live.',
        'Clerk: calls and serves the next ticket at the counter.',
        'Office admin and CITS admin: manage windows, staff, and reports.',
      ] },
      { heading: 'Architecture', points: [
        'One Go process owns the API, live updates, and the mail worker.',
        'PostgreSQL owns admission, queue order, ticket state, and delivery intents.',
        'Live updates are server-sent events, sent only after the database commits.',
        'React and Vite build the frontend. Nginx serves it and proxies the API.',
      ] },
    ],
    placeholder: { eyebrow: 'Ateneo de Zamboanga University', title: 'Easy Queue', text: 'Same-day lines for every office window.' },
    gallery: [],
    relatedSlugs: ['adzu-vp-cafeteria', 'social-development-unit'],
  },
  {
    slug: 'adzu-vp-cafeteria', group: 'university', title: 'ADZU Cafeteria Management', period: 'Sep–Nov 2026', category: 'Management system',
    company: 'Ateneo de Zamboanga University · Office of the VP for Administration', logo: '/images/adzu-logo.webp',
    summary: 'A cafeteria management system for the university\'s VP for Administration office. It replaces the monitoring spreadsheets for inventory, concessionaires, order slips, invoices, and evaluations.',
    role: 'Full-stack developer',
    responsibilities: [
      'I built inventory with delivery batches, order slips, and sales invoices.',
      'I built concessionaire records, evaluations, violations, and supplier monitoring reports.',
      'I set up staff accounts with four roles, plus a personal access key for each concessionaire stall.',
      'I kept every money and stock change inside one locked database transaction.',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Drizzle ORM', 'MySQL', 'TiDB Cloud', 'Vercel'],
    bodySections: [
      { heading: 'The problem', points: [
        'The office tracked cafeteria supplies and concessionaires in separate spreadsheets.',
        'Suppliers like Coke, water, and Asia Brewery each had their own monitoring sheet.',
        'Goal: one system for stock, sales documents, and concessionaire records.',
      ] },
      { heading: 'Who uses it', points: [
        'System Admin, Canteen Coordinator, and Staff Support sign in with a username and password.',
        'Each concessionaire stall signs in with its own access key.',
      ] },
      { heading: 'Architecture', points: [
        'Next.js App Router with React and shadcn/ui.',
        'MySQL on TiDB Cloud through Drizzle ORM.',
        'Money and stock writes are one transaction each, with row locks, so counts never drift.',
      ] },
    ],
    placeholder: { eyebrow: 'Office of the VP for Administration', title: 'Cafeteria', text: 'Inventory, invoices and concessionaire records.' },
    gallery: [],
    relatedSlugs: ['easy-queue', 'ims'],
  },
  {
    slug: 'fragscents', group: 'product', title: 'Fragscents', period: 'Oct 2026–Present', category: 'E-commerce storefront',
    company: 'Fragscents (my own business)', logo: '/images/fragscents-logo.webp',
    notice: 'Online checkout is not open yet. The storefront and catalog are live.',
    summary: 'A storefront for my own perfume business, selling authentic Middle Eastern fragrances, with an owner console for products, restocks, and homepage content.',
    role: 'Owner and full-stack developer',
    responsibilities: [
      'I designed and built the storefront: catalog, search, fragrance finder, product pages, and wishlist.',
      'I built the owner console for products, stock, and the homepage sections.',
      'I produced the product posters and short films and serve them from a CDN.',
    ],
    technologies: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2', 'Playwright'],
    bodySections: [
      { heading: 'The business', points: [
        'I resell authentic Middle Eastern perfumes.',
        'Customers used to ask for stock and prices one chat at a time.',
        'Goal: a store people can browse on their phone, with live stock.',
      ] },
      { heading: 'What is on it', points: [
        'A catalog with search, collections, and a fragrance finder.',
        'Product pages with notes, posters, and short silent films.',
        'An owner console behind Cloudflare Access.',
      ] },
      { heading: 'Architecture', points: [
        'Astro renders the pages. React islands handle the interactive parts.',
        'Cloudflare Workers runs it, with D1 for data and R2 for media.',
        'Unit and browser tests run before every deploy.',
      ] },
    ],
    cover: '/images/fragscents1.webp', gallery: ['/images/fragscents1.webp'],
    externalUrl: 'https://www.fragscents.com', relatedSlugs: ['casadelentes', 'suntastic-website'],
  },
  {
    slug: 'project-silip', group: 'product', title: 'Project SILIP', period: 'Jun–Jul 2026', category: 'Desktop QA tool',
    company: 'Capytech E-Learning Solutions · Internship', logo: '/images/capytech-logo.webp',
    summary: 'A local desktop tool that helps e-learning teams inspect, debug, and check SCORM courses before they upload them to an LMS.',
    role: 'Solutions developer intern',
    responsibilities: [
      'I built the desktop app that imports and plays SCORM 1.2 and 2004 packages locally.',
      'I built the live timeline of SCORM calls, variable changes, and course events.',
      'I added automated checks for accessibility and spelling on the running course.',
    ],
    technologies: ['C#', '.NET', 'Photino.NET', 'ASP.NET Core', 'EF Core', 'SQLite', 'SignalR', 'React', 'TypeScript', 'Zustand', 'Python'],
    bodySections: [
      { heading: 'The problem', points: [
        'Instructional designers export SCORM courses from Articulate 360.',
        'Testing them meant uploading to an LMS every time something changed.',
        'Goal: open and debug a course package on your own computer.',
      ] },
      { heading: 'How it works', points: [
        'Import a SCORM zip. The app reads the manifest and plays the course.',
        'A mock LMS API records every SCORM call and variable change in a timeline.',
        'Accessibility and spelling checks run against the live course.',
      ] },
      { heading: 'Architecture', points: [
        'Photino.NET desktop shell with a .NET Web API and EF Core on SQLite.',
        'SignalR pushes telemetry to the React interface in real time.',
        'An optional local Python helper answers questions about the course.',
      ] },
    ],
    placeholder: { eyebrow: 'Capytech · Internship', title: 'Project SILIP', text: 'SCORM inspection on your own desktop.' },
    gallery: [],
    sourceUrl: 'https://github.com/ClydeQue/Project-Silip',
    relatedSlugs: ['social-development-unit', 'easy-queue'],
  },
  {
    slug: 'social-development-unit', group: 'university', title: 'Social Development Unit', period: 'Sept–Dec 2025', category: 'Full-stack platform',
    company: 'Ateneo de Zamboanga University · Social Development Unit', logo: '/images/sdu-logo-white.webp',
    summary: 'A centralized project-monitoring and reporting platform for six university offices.',
    role: 'Full-stack developer and project manager',
    responsibilities: [
      'I brought project and report submissions from six offices into one platform.',
      'I built separate views for each office and the Unit Director.',
      'I added SDG-alignment tracking to the reporting workflow.',
    ],
    technologies: ['React', 'Vite', 'MUI', 'TanStack Query', 'Axios', 'React PDF', 'Express', 'Supabase', 'PostgreSQL', 'JWT'],
    bodySections: [
      { heading: 'The problem', points: [
        'Six university offices reported projects to the Social Development Unit separately.',
        'The Unit Director had no single view of progress.',
      ] },
      { heading: 'System', points: [
        'Each office submits projects and reports in its own view.',
        'The Unit Director sees every update in one dashboard.',
        'Projects are tagged by SDG alignment, and reports export to PDF.',
      ] },
      { heading: 'My role', points: [
        'Full-stack developer and project manager, Sept to Dec 2025.',
        'Built the office workflows, reporting views, and the Express services behind them.',
      ] },
    ],
    cover: '/images/sdu1.webp', gallery: ['/images/sdu1.webp', '/images/sdu2.webp'],
    externalUrl: 'https://ateneo-sdu.vercel.app', relatedSlugs: ['orsem-family-feud', 'ims'],
  },
  {
    slug: 'leo-rent-a-car', group: 'client', title: 'LeoRentACar', period: 'Jul–Aug 2025', category: 'Client website',
    company: 'LeoRentACar', logo: '/images/leo-logo.webp',
    summary: 'A responsive fleet and services website with email-based booking inquiries.',
    role: 'Freelance web developer and interface designer',
    responsibilities: [
      'I designed the fleet and services pages in Figma before building them.',
      'I built the responsive site with lazy-loaded images and scroll interactions.',
      'I connected booking inquiries to email. The site does not take online payments.',
    ],
    technologies: ['Figma', 'Tailwind CSS', 'React', 'Vite', 'React Router', 'Resend'],
    bodySections: [
      { heading: 'Customer journey', points: [
        'Browse the fleet and services, including airport transfers and corporate travel.',
        'Send a booking inquiry. No online payment.',
      ] },
      { heading: 'Design and performance', points: [
        'Designed in Figma first, then built the responsive pages.',
        'Lazy-loaded images and IntersectionObserver for scroll interactions.',
      ] },
      { heading: 'Inquiry flow', points: [
        'Inquiries go to the owner by email through Resend.',
        'Porkbun handles the domain and email setup.',
      ] },
    ],
    cover: '/images/leo1.webp', gallery: ['/images/leo1.webp', '/images/leo2.webp'],
    externalUrl: 'https://leorentacarph.com', relatedSlugs: ['court-avenue', 'mujer-lgbtq'],
  },
  {
    slug: 'mujer-lgbtq', group: 'university', title: 'Mujer LGBTQ+', period: '2024', category: 'Informational website',
    company: 'Mujer-LGBT Organization Inc.', logo: '/images/mujer-logo.webp',
    summary: 'A team-built informational website for a Zamboanga City nonprofit human-rights organization.', role: 'Team contributor',
    responsibilities: [
      'I contributed to the website as part of the team.',
      'We presented the organization’s history, advocates, and goals.',
      'We shared information about LGBTQIA+ rights, HIV/AIDS awareness, and community empowerment.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    bodySections: [
      { heading: 'Purpose', points: [
        'Informational site for Mujer-LGBT Organization Inc., a Zamboanga City nonprofit.',
      ] },
      { heading: 'Content', points: [
        'The organization’s history, advocates, and goals.',
        'LGBTQIA+ rights, HIV/AIDS awareness, and community resources.',
      ] },
      { heading: 'My role', points: [
        'Team contributor on the pages and how the content was presented.',
      ] },
    ],
    cover: '/images/lgbt1.webp', gallery: ['/images/lgbt1.webp', '/images/lgbt2.webp'],
    externalUrl: 'https://mujer-lgbt-zc.vercel.app', relatedSlugs: ['leo-rent-a-car', 'orsem-family-feud'],
  },
  {
    slug: 'orsem-family-feud', group: 'university', title: 'OrSem 2025 Family Feud', period: '2025', category: 'Event experience',
    company: 'Ateneo de Zamboanga University · OrSem 2025', logo: '/images/feud-logo.webp',
    summary: 'For OrSem 2025, we built a custom Family Feud game with Next.js. A host control panel manages questions, answer reveals, strikes, and scores while a separate audience view shows the game board.', role: 'Implementation contributor',
    responsibilities: [
      'I worked with a Computer Science senior who led the build and helped implement the host controls and audience display.',
      'I contributed to the question, answer reveal, strike, and scoring flow.',
      'I helped prepare the separate game views used during the orientation event.',
    ],
    technologies: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Supabase', 'Framer Motion'],
    bodySections: [
      { heading: 'Event', points: [
        'We built a custom Family Feud system for OrSem 2025 at Ateneo de Zamboanga University.',
        'The game uses Next.js and TypeScript, with a host control panel and a separate audience-facing board.',
      ] },
      { heading: 'Game flow', points: [
        'The host sets up teams and questions, reveals answers, records strikes, and adjusts scores.',
        'The audience board presents the active round, question, revealed answers, and team scores.',
        'The host and audience views read browser-local game state in this implementation.',
      ] },
      { heading: 'My role', points: [
        'I assisted the Computer Science senior who led development.',
        'I helped with the controller and display interactions, including question and score handling.',
      ] },
    ],
    cover: '/images/feud.png',
    gallery: ['/images/feud-idle-figma.webp', '/images/feud-game-figma.webp'],
    galleryLabel: 'Finished Figma screens',
    galleryAlt: ['OrSem Family Feud idle screen design', 'OrSem Family Feud round-one game board design'],
    sourceUrl: 'https://github.com/Arainf/familyfeud',
    relatedSlugs: ['social-development-unit', 'mujer-lgbtq'],
  },
]

const experiencePhases = [
  {
    organization: 'Ateneo de Zamboanga University', role: 'System Developer', period: 'Aug 2026–Present',
    location: 'Zamboanga City, Philippines',
    summary: 'I build Easy Queue, a system that lets students join campus office queues remotely and track their turn. I worked on the priority and first-come ordering in PostgreSQL, the live ticket updates, and the controls clerks use to call and serve students. I started it with Next.js and NestJS, then rebuilt it with Go and React.',
    skills: [{ label: 'Next.js' }, { label: 'NestJS' }, { label: 'Go' }, { label: 'React' }, { label: 'PostgreSQL' }],
  },
  {
    organization: 'NGnair Payments', role: 'Software Engineer · AI Automation', period: 'Jul 2026–Present',
    location: 'Wyoming, USA · Remote',
    summary: 'I work on frontend development, QA, and AI-assisted automation for payment products across microservices and microfrontends. I refactored about 45% of one payments microfrontend repository and built Next.js interfaces with Apollo GraphQL for merchant onboarding and access workflows. I also build Playwright regression checks and Python QA scripts, trace staging issues from the interface down to the services, and verify the fixes.',
    skills: [{ label: 'Next.js', icon: 'experience-react' }, { label: 'TypeScript', icon: 'experience-typescript' }, { label: 'GraphQL' }, { label: 'Python' }, { label: 'QA & regression' }, { label: 'AI automation' }, { label: 'Microfrontends' }],
  },
  {
    organization: 'Capytech E-Learning Solutions', role: 'Solutions Developer Intern', period: 'Jun–Jul 2026',
    location: 'Zamboanga City, Philippines',
    summary: 'I built a SCORM QA sandbox so the team could inspect course packages and reproduce playback issues locally. I also developed an offline Python retrieval service and customized Moodle interfaces for corporate e-learning clients. I received the Best Intern award.',
    skills: [{ label: 'C#' }, { label: 'ASP.NET Core' }, { label: 'Python' }, { label: 'SQLite' }, { label: 'SCORM' }],
  },
  {
    organization: 'JP Consulting & Services LLC', role: 'Full Stack Developer', period: 'Jun 2025–Jul 2026',
    duration: '1 year 1 month',
    location: 'United Arab Emirates · Remote',
    summary: 'I worked remotely as a full stack developer on JavaScript and TypeScript projects for Australian clients, with guidance from a senior developer. I contributed across frontend and backend development, API integrations, and responsive interfaces.',
    certificate: {
      title: 'Certificate of employment',
      issuer: 'JP Consulting & Services LLC',
      period: 'June 6, 2025 to July 12, 2026',
      image: '/portfolio/Certificate_Of_Employment_Kenneth_Clyde_Que.png',
    },
    skills: [{ label: 'JavaScript', icon: 'experience-javascript' }, { label: 'TypeScript', icon: 'experience-typescript' }, { label: 'Web development' }],
  },
]

const education = {
  school: 'Ateneo de Zamboanga University', degree: 'Bachelor of Science in Computer Science', period: 'Aug 2022–Present',
  logo: '/images/adzu_logo.png', href: 'https://adzu.edu.ph/',
  summary: 'I’m studying Computer Science and building my skills in web development, cloud computing, and systems architecture through coursework and projects.',
}

const collection = {
  allCategory: { id: 'all', name: 'All resources', description: 'Browse the complete local collection.' },
  categories: [
    { id: 'ai-development', name: 'AI & Development', description: 'QA sandbox reference notes.' },
    { id: 'learning-references', name: 'Learning & References', description: 'Multi-office architecture notes.' },
    { id: 'tools-libraries', name: 'Tools & Libraries', description: 'React server-state and interface documentation.' },
  ],
  resources: [
    { id: 'scorm-package-testing', name: 'SCORM package testing', description: 'A local QA sandbox approach for testing SCORM packages exported from Articulate 360.', categoryId: 'ai-development', source: 'Portfolio case-study note', destination: '/blog/capytech-scorm-qa-sandbox', actionLabel: 'Open case study', tags: ['SCORM', 'C#', 'ASP.NET Core', 'SQLite'] },
    { id: 'multi-office-reporting', name: 'Multi-office reporting', description: 'Patterns for consolidating submissions and visibility across six offices with role-specific views.', categoryId: 'learning-references', source: 'Portfolio case-study note', destination: '/blog/sdu-multi-office-dashboard', actionLabel: 'Open case study', tags: ['reporting', 'roles', 'SDG alignment', 'dashboard'] },
    { id: 'tanstack-query', name: 'TanStack Query', description: 'A client-side data-fetching library used in portfolio projects for server-state workflows.', categoryId: 'tools-libraries', source: 'Official documentation', destination: 'https://tanstack.com/query/latest', actionLabel: 'Open documentation', tags: ['React', 'Next.js', 'data fetching'] },
    { id: 'figma-first-interface-work', name: 'Figma-first interface work', description: 'A design-to-implementation workflow used for the LeoRentACar client website.', categoryId: 'tools-libraries', source: 'Official documentation', destination: 'https://help.figma.com/hc/en-us', actionLabel: 'Open documentation', tags: ['Figma', 'Tailwind CSS', 'responsive design'] },
  ],
}

const posts = [
  {
    slug: 'capytech-scorm-qa-sandbox', title: 'A local SCORM QA sandbox for instructional-design workflows',
    dek: 'How I built a desktop sandbox to test SCORM course packages locally during my Capytech internship.', published: null,
    category: 'Portfolio case-study note', cover: '/images/profme.webp', context: { label: 'View experience context', path: '/experience' },
    sections: [
      { heading: 'Why I built it', body: 'At Capytech, I worked on a sandbox for testing SCORM packages exported from Articulate 360. Basically, it gave us a way to run and debug those course packages locally.' },
      { heading: 'How it works', body: 'I built the desktop app with Photino.NET, C#, and ASP.NET Core. It reads the package manifest, simulates SCORM 1.2 and 2004 playback, and records telemetry in SQLite.' },
      { heading: 'What it covers', body: 'The sandbox focuses on local package testing. It brings manifest parsing, playback simulation, and telemetry together so the package’s behavior can be inspected during QA.' },
    ],
  },
  {
    slug: 'sdu-multi-office-dashboard', title: 'Centralizing visibility for six university offices',
    dek: 'How I worked on a reporting platform that brings updates from six university offices into one place.', published: null,
    category: 'Portfolio case-study note', cover: '/images/sdu1.webp', context: { label: 'View Social Development Unit project', path: '/projects/social-development-unit' },
    sections: [
      { heading: 'The need', body: 'The Social Development Unit needed to collect project updates and reports from six offices. I worked on bringing that process into one system.' },
      { heading: 'How it works', body: 'Each office submits its updates through its own view. The Unit Director can see the reports together, including SDG-alignment tracking. I used React, Express, and Supabase for the platform.' },
      { heading: 'My contribution', body: 'I worked as a full-stack developer and project manager from September to December 2025. The work connected office submissions, access rules, and the director’s reporting view.' },
    ],
  },
]

const activity = githubActivity

const recognition = [
  { title: 'Weaveable', label: 'Build with AI Hackathon 2026', detail: '1st Runner-Up; frontend developer and project co-lead.' },
  { title: 'Anyam', label: 'CHED-DOT Tourism Startup Challenge 2025', detail: 'Region IX Winner and National Qualifier; project co-lead.' },
  { title: 'Capytech', label: 'Capytech E-Learning Solutions', detail: 'Best Intern award, 2026.' },
]

export const portfolio = deepFreeze({
  identity: {
    name: 'Kenneth Clyde Que', shortName: 'Clyde Que', initials: 'CQ',
    role: 'Software engineer, product builder, and interface designer', portrait: '/images/profme.webp', brandMark: '/images/brand/clyde-mark.png',
  },
  navigation: [
    { label: 'About', path: '/about' }, { label: 'Projects', path: '/projects' },
    { label: 'Experience', path: '/experience' }, { label: 'Collection', path: '/collection' },
  ],
  socials: {
    github: 'https://github.com/ClydeQue', linkedin: 'https://www.linkedin.com/in/kenneth-que/', email: 'mailto:kennethque101@gmail.com',
  },
  home: {
    personal: {
      eyebrow: 'Software engineer / product builder', title: 'Clyde Que', greeting: 'I’m', displayName: 'CLYDE',
      statement: 'I build web applications and business systems that make everyday work easier.',
      associations: [
        { name: 'NGnair Payments', logo: '/images/associations/ngnair.svg', alt: 'NGnair Payments', href: 'https://ngnair.com/' },
        { name: 'Ateneo de Zamboanga University', logo: '/images/adzu_logo.png', alt: 'Ateneo de Zamboanga University', href: 'https://adzu.edu.ph/' },
        { name: 'Capytech E-Learning Solutions', logo: '/images/associations/capytech.png', alt: 'Capytech E-Learning Solutions', href: 'https://capytech.com/en/' },
      ],
      techGroups: personalTechGroups,
      description: [
        { segments: [
          { text: 'I started as a full-stack developer and now work as a ' },
          { text: 'software engineer at NGnair', emphasis: true },
          { text: ' and a system developer at Ateneo de Zamboanga University. I like being part of an engineering team where I can contribute and keep learning. In summer 2026, I interned at Capytech as a Solutions Developer.' },
        ] },
        { segments: [
          { text: 'I’ve worked with ' },
          { text: '5+ clients', emphasis: true },
          { text: ' on booking websites, content management systems, inventory systems, and POS integrations with thermal printers. My work includes ' },
          { text: 'Next.js, NestJS, ASP.NET Core, Go, GraphQL, and REST APIs', emphasis: true },
          { text: '. I’ve also worked on microservices and microfrontends, and I use AWS, Cloudflare, Docker, and GitHub Actions for delivery.' },
        ] },
        { segments: [
          { text: 'I use ' },
          { text: 'Codex and Claude Code', emphasis: true },
          { text: ' in my agentic AI coding workflow. I still review the code and test what I build.' },
        ] },
      ],
      recognitionLabel: 'Recognition from project work and hackathons',
    },
    professional: {
      title: 'Kenneth Clyde Que',
      techGroups: professionalTechGroups,
      about: [
        { segments: [
          { text: 'Hi, I’m Clyde. I started as a full-stack developer and now work as a ' },
          { text: 'software engineer at NGnair', emphasis: true },
          { text: ' and a system developer at Ateneo de Zamboanga University. I like contributing to an engineering team and learning from the people I work with. In summer 2026, I interned at Capytech as a Solutions Developer.' },
        ] },
        { segments: [
          { text: 'I’ve worked with ' },
          { text: '5+ clients', emphasis: true },
          { text: ' on booking websites, content management systems, inventory systems, and POS integrations with thermal printers. I work with ' },
          { text: 'Next.js, NestJS, ASP.NET Core, Go, GraphQL, and REST APIs', emphasis: true },
          { text: '. I’ve also worked on microservices and microfrontends, and I use AWS, Cloudflare, Docker, and GitHub Actions for delivery.' },
        ] },
        { segments: [
          { text: 'I use ' },
          { text: 'Codex and Claude Code', emphasis: true },
          { text: ' in my agentic AI coding workflow. I still review the code and test what I build.' },
        ] },
      ],
    },
  },
  projects, experiencePhases, education, collection, posts, activity, recognition,
})
