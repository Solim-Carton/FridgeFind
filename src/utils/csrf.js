// A CSRF token is a random value that a form must send back with it.
// A page on another site cannot know it, so a forged submission fails the check.
const KEY = 'csrfToken'

// Creates the token once per browser tab session, then reuses it
export function getCsrfToken() {
  try {
    let token = sessionStorage.getItem(KEY)
    if (!token) {
      token = crypto.randomUUID()
      sessionStorage.setItem(KEY, token)
    }
    return token
  } catch {
    return ''
  }
}

// True only if the token a form sent back matches the stored one
export function isValidCsrf(submitted) {
  const expected = getCsrfToken()
  return expected !== '' && submitted === expected
}