import {
  LayoutDashboard,
  UserRound,
  CalendarCheck,
  BookOpen,
  ClipboardList,
  CalendarClock,
  GraduationCap,
  Megaphone,
} from 'lucide-react'

export const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/profile', label: 'My Profile', icon: UserRound },
  { href: '/attendance', label: 'Attendance', icon: CalendarCheck },
  { href: '/notes', label: 'Subject Notes', icon: BookOpen },
  { href: '/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/timetable', label: 'Timetable', icon: CalendarClock },
  { href: '/results', label: 'Exam Results', icon: GraduationCap },
  { href: '/notices', label: 'Notices', icon: Megaphone },
]
