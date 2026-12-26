import { portfolio } from './portfolio.js'

export const projectBySlug = (slug) => portfolio.projects.find((item) => item.slug === slug)

export const postBySlug = (slug) => portfolio.posts.find((item) => item.slug === slug)

export const relatedProjects = (slug) => projectBySlug(slug).relatedSlugs.map(projectBySlug)
