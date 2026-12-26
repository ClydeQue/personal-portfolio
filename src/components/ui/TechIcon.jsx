const logos = {
  React: 'react', 'Next.js': 'nextdotjs', TypeScript: 'typescript', JavaScript: 'javascript', Go: 'go',
  Python: 'python', HTML: 'html', CSS: 'css', 'Tailwind CSS': 'tailwind-mark', MUI: 'mui',
  'TanStack Query': 'tanstack', 'C#': 'csharp', 'ASP.NET Core': 'dotnet', NestJS: 'nestjs', 'Node.js': 'nodejs', Express: 'express', GraphQL: 'graphql',
  PostgreSQL: 'postgre', CockroachDB: 'cockroachlabs', Supabase: 'supabase', Neon: 'neon', SQLite: 'sqlite', 'EF Core': 'dotnet',
  'JWT/JWKS': 'jsonwebtokens', 'Cloudflare Access (Zero Trust)': 'cloudflare', 'GCP IAM': 'googlecloud',
  'Workload Identity Federation': 'googlecloud', GCP: 'googlecloud', 'Cloud Run': 'googlecloud', 'Cloud Build': 'googlecloud',
  'Cloud Storage': 'googlecloudstorage', 'Compute Engine': 'googlecloud', 'Secret Manager': 'googlecloud',
  'AWS EC2': 'aws', 'AWS S3': 'aws', 'Cloudflare D1': 'cloudflare',
  'Cloudflare Workers': 'cloudflareworkers', 'Cloudflare R2': 'cloudflare',
  'Cloudflare WAF': 'cloudflare', Turnstile: 'cloudflare', Docker: 'docker', 'GitHub Actions': 'githubactions', Vercel: 'vercel',
  'Codex CLI': 'openai', 'Claude Code CLI': 'claude', 'OpenAI API': 'openai', Neovim: 'neovim', LazyVim: 'neovim',
  'Custom Lua modules': 'lua', LazyGit: 'git', Git: 'git', Figma: 'figma', Vite: 'vite',
}

// Single-colour logos are drawn in ink. The others keep their colours, because flattening them would hide their lettering.
const singleColour = new Set([
  'react', 'nextdotjs', 'go', 'mui', 'tanstack', 'dotnet', 'nestjs', 'graphql', 'express', 'cockroachlabs',
  'neon', 'sqlite', 'jsonwebtokens', 'googlecloud', 'googlecloudstorage',
  'cloudflareworkers', 'cloudflare', 'githubactions', 'vercel', 'claude', 'neovim', 'lua', 'vite',
])

// These have dark lettering, so on the dark page they are drawn in ink too.
const darkLettering = new Set(['aws', 'git', 'nodejs', 'tailwind-mark'])

// Practices, and tools without a free logo, get a plain pictogram instead of an invented mark.
const pictograms = {
  Java: 'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 2v4M12 2v4',
  SQL: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  Shell: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
  'GitHub CLI': 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
  'REST APIs': 'M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18',
  Hono: 'M3 5h18v14H3zM3 10h18M7 15h5',
  Microservices: 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4',
  Microfrontends: 'M2 3h20v18H2zM2 8h20M9 8v13M9 14h13',
  SCORM: 'M3 3h7l2 2 2-2h7v16h-7l-2 2-2-2H3zM12 5v16',
  'Row-Level Security': 'M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM8 12l3 3 5-6',
  'AI-assisted QA': 'M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5zM18 17l2 2 3-4',
  'Context engineering': 'M3 4h12v12H3zM8 8h12v12H8M6 8h5M6 12h5',
  'Prompt engineering': 'M3 3h18v14H8l-5 4zM7 7l3 3-3 3m6 0h4',
  'Graph Engineering': 'M5 5h.01M19 5h.01M12 12h.01M5 19h.01M19 19h.01M5 5l7 7 7-7M5 19l7-7 7 7',
  'Loop Engineering': 'M20 11a8 8 0 0 0-14-5L4 8m0-4v4h4M4 13a8 8 0 0 0 14 5l2-2m0 4v-4h-4',
}

export default function TechIcon({ name }) {
  const logo = logos[name]
  const tone = singleColour.has(logo) ? ' tech-icon--mono' : darkLettering.has(logo) ? ' tech-icon--dark' : ''
  return logo
    ? <img className={`tech-icon${tone}`} src={`/techstack/${logo}.svg`} alt="" width="22" height="22" loading="lazy" />
    : <svg className="tech-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={pictograms[name]} /></svg>
}
