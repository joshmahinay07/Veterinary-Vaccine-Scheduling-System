import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

/**
 * Get the current authenticated session (Server Component / Route Handler)
 */
export async function getSession() {
  const supabase = await createClient()
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) return null
  return session
}

/**
 * Get the current user (Server Component / Route Handler)
 */
export async function getUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) return null
  return user
}

/**
 * Get the role from user metadata
 */
export async function getUserRole() {
  const user = await getUser()
  if (!user) return null
  return user.user_metadata?.role ?? null
}

/**
 * Require authentication — redirects to /login if not authenticated
 */
export async function requireAuth() {
  const session = await getSession()
  if (!session) redirect('/login')
  return session
}

/**
 * Require a specific role — redirects to /unauthorized if role doesn't match
 * @param {string|string[]} allowedRoles
 */
export async function requireRole(allowedRoles) {
  const session = await requireAuth()
  const role = session.user?.user_metadata?.role
  const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]
  if (!allowed.includes(role)) redirect('/unauthorized')
  return { session, role }
}
