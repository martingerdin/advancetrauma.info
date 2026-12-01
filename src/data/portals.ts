/** Audience / member portals — shared by header and footer, separate from page sections. */

export type PortalLink = {
  id: string
  label: string
  href: string
}

export const trialManagementPortal: PortalLink = {
  id: 'tmg',
  label: 'Trial management',
  href: '/tmg',
}

export const trialManagementLoginPortal: PortalLink = {
  id: 'tmg',
  label: 'Trial management login',
  href: '/tmg',
}
