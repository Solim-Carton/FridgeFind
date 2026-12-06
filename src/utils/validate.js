// Shared input checks. Forms and the search both use these.

// Returns an error message, or '' when the value is fine
export function validateUsername(username) {
  const value = username.trim()
  if (value.length < 3) return 'Username must be at least 3 characters.'
  if (value.length > 20) return 'Username must be 20 characters or fewer.'
  if (!/^[A-Za-z0-9_]+$/.test(value)) return 'Username can only use letters, numbers, and underscores.'
  return ''
}

export function validatePassword(password) {
  if (password.length < 6) return 'Password must be at least 6 characters.'
  if (password.length > 64) return 'Password must be 64 characters or fewer.'
  return ''
}

// Turns typed text like "Chicken, rice!!" into a safe list: ["Chicken", "rice"]
// It keeps letters, numbers, spaces, hyphens, and apostrophes, and drops everything else.
export function cleanIngredients(text) {
  const items = (text || '')
    .split(',')
    .map((item) => item.replace(/[^\p{L}\p{N} '-]/gu, '').trim().slice(0, 40))
    .filter(Boolean)
  return [...new Set(items)].slice(0, 10) // no duplicates, at most 10 ingredients
}