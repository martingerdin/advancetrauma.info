import { Store } from '@geajs/core'
import {
  trialManagementLoginPortal,
  trialManagementPortal,
  type PortalLink,
} from '../data/portals'

/** Session proof must equal the configured password hash (not a forgeable "true" flag). */
const SESSION_KEY = 'advance-trauma-tmg-session'
const LEGACY_AUTH_FLAG = 'advance-trauma-tmg-authenticated'

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

/** Constant-time string compare to avoid leaking hash length/prefix via early exit. */
function timingSafeEqual(left: string, right: string): boolean {
  const length = Math.max(left.length, right.length)
  let mismatch = left.length === right.length ? 0 : 1

  for (let index = 0; index < length; index += 1) {
    const a = left.charCodeAt(index) || 0
    const b = right.charCodeAt(index) || 0
    mismatch |= a ^ b
  }

  return mismatch === 0
}

function expectedPasswordHash(): string {
  return (import.meta.env.VITE_TMG_PASSWORD_HASH ?? '').trim().toLowerCase()
}

/**
 * Shared soft-gate for Trial Team and Trial Management Group pages.
 * One password unlocks both member areas for the browser session.
 */
class MembersAuthStore extends Store {
  password = ''
  loginError = ''
  authenticated = false
  authInitialized = false

  get configured(): boolean {
    return Boolean(expectedPasswordHash())
  }

  get loginStatusMessage(): string {
    if (!this.configured) return 'Trial management access is not configured yet.'
    if (this.loginError) return this.loginError
    return 'Enter the shared password to view Trial Team and Trial Management Group updates.'
  }

  get loginStatusClass(): string {
    if (!this.configured || this.loginError) {
      return 'contact-form__status contact-form__status--error'
    }
    return 'contact-form__status'
  }

  /** One Trial management portal; label shifts to “login” while signed out. */
  get portals(): readonly PortalLink[] {
    return [this.authenticated ? trialManagementPortal : trialManagementLoginPortal]
  }

  private readSessionProof(): string {
    if (typeof window === 'undefined') return ''
    return window.sessionStorage.getItem(SESSION_KEY) ?? ''
  }

  hasValidSession(): boolean {
    const expected = expectedPasswordHash()
    if (!expected) return false
    return timingSafeEqual(this.readSessionProof(), expected)
  }

  hydrateAuth() {
    if (this.authInitialized) return

    this.authInitialized = true
    this.authenticated = this.hasValidSession()

    // Drop legacy forgeable "true" flags and any other invalid proof.
    if (!this.authenticated && typeof window !== 'undefined') {
      window.sessionStorage.removeItem(SESSION_KEY)
      window.sessionStorage.removeItem(LEGACY_AUTH_FLAG)
    }
  }

  setPassword(value: string) {
    this.password = value
    if (this.loginError) this.loginError = ''
  }

  async submitPassword(event: Event): Promise<boolean> {
    event.preventDefault()

    const expectedHash = expectedPasswordHash()
    if (!expectedHash) {
      this.loginError = 'Trial management access is not configured yet.'
      return false
    }

    const actualHash = await sha256Hex(this.password)

    if (!timingSafeEqual(actualHash, expectedHash)) {
      this.loginError = 'Incorrect password.'
      return false
    }

    this.password = ''
    this.loginError = ''
    this.authenticated = true
    window.sessionStorage.setItem(SESSION_KEY, expectedHash)
    return true
  }

  logout() {
    this.authenticated = false
    this.password = ''
    this.loginError = ''
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(SESSION_KEY)
      window.sessionStorage.removeItem(LEGACY_AUTH_FLAG)
    }
  }
}

const membersAuthStore = new MembersAuthStore()
membersAuthStore.hydrateAuth()

export default membersAuthStore
