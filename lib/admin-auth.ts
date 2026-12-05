import { cookies } from 'next/headers'

import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/admin-token'

export async function isAdminAuthenticated() {
  const store = await cookies()
  return verifyAdminToken(store.get(ADMIN_COOKIE)?.value)
}
