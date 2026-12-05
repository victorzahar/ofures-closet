import type { Metadata } from 'next'

import { AdminApp } from '@/components/admin/admin-app'

export const metadata: Metadata = {
  title: 'Shop admin',
  robots: { index: false, follow: false, nocache: true },
}

export const dynamic = 'force-dynamic'

export default function AdminPage() {
  return <AdminApp />
}
