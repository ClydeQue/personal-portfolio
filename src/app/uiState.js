export const VIEW_STORAGE_KEY = 'portfolio-view'

export function readPortfolioView(storage) {
  try {
    return storage?.getItem(VIEW_STORAGE_KEY) === 'professional' ? 'professional' : 'personal'
  } catch {
    return 'personal'
  }
}

export function writePortfolioView(storage, view) {
  try {
    storage?.setItem(VIEW_STORAGE_KEY, view === 'professional' ? 'professional' : 'personal')
  } catch {
    return false
  }
  return true
}
