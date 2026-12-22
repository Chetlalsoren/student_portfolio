import type { Metadata } from 'next'
import { PageHeader } from '@/components/portal/ui'
import { NoticeBoard } from '@/components/portal/notice-board'

export const metadata: Metadata = { title: 'College Notices — Campus Portal' }

export default function NoticesPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="College Notices" description="Official announcements from departments, exam cell and student council." />
      <NoticeBoard />
    </div>
  )
}
