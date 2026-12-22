export const student = {
  name: 'Aarav Sharma',
  initials: 'AS',
  rollNo: 'CS21B047',
  email: 'aarav.sharma@college.edu',
  phone: '+91 98765 43210',
  dob: '14 March 2004',
  gender: 'Male',
  bloodGroup: 'B+',
  program: 'B.Tech Computer Science',
  semester: 'Semester 6',
  section: 'Section B',
  batch: '2021 – 2025',
  advisor: 'Dr. Meera Iyer',
  address: '42 Lake View Road, Bengaluru, Karnataka 560034',
  guardian: 'Rajesh Sharma',
  guardianPhone: '+91 98450 11223',
  cgpa: 8.74,
  credits: 112,
}

export type Subject = {
  code: string
  name: string
  faculty: string
  attended: number
  total: number
}

export const subjects: Subject[] = [
  { code: 'CS601', name: 'Machine Learning', faculty: 'Dr. Meera Iyer', attended: 38, total: 42 },
  { code: 'CS602', name: 'Compiler Design', faculty: 'Prof. Anil Kumar', attended: 31, total: 40 },
  { code: 'CS603', name: 'Computer Networks', faculty: 'Dr. Sneha Rao', attended: 35, total: 38 },
  { code: 'CS604', name: 'Cloud Computing', faculty: 'Prof. Vikram Das', attended: 27, total: 36 },
  { code: 'CS605', name: 'Software Engineering', faculty: 'Dr. Priya Nair', attended: 33, total: 35 },
  { code: 'HS601', name: 'Professional Ethics', faculty: 'Prof. Ravi Menon', attended: 18, total: 20 },
]

export type DayStatus = 'present' | 'absent' | 'leave' | 'holiday' | 'none'

// December 2026 — 1st falls on a Tuesday
export const attendanceCalendar: { day: number; status: DayStatus }[] = Array.from(
  { length: 31 },
  (_, i) => {
    const day = i + 1
    const weekday = (day + 1) % 7 // 0 = Sunday
    if (weekday === 0) return { day, status: 'holiday' as const }
    if (day > 22) return { day, status: 'none' as const }
    if ([4, 15].includes(day)) return { day, status: 'absent' as const }
    if (day === 10) return { day, status: 'leave' as const }
    return { day, status: 'present' as const }
  },
)

export type Note = {
  id: string
  title: string
  subject: string
  type: 'PDF' | 'Slides' | 'Doc'
  pages: number
  uploadedBy: string
  date: string
}

export const notes: Note[] = [
  { id: 'n1', title: 'Gradient Descent & Optimizers', subject: 'Machine Learning', type: 'PDF', pages: 24, uploadedBy: 'Dr. Meera Iyer', date: '18 Dec' },
  { id: 'n2', title: 'Support Vector Machines', subject: 'Machine Learning', type: 'Slides', pages: 38, uploadedBy: 'Dr. Meera Iyer', date: '11 Dec' },
  { id: 'n3', title: 'LR Parsing Techniques', subject: 'Compiler Design', type: 'PDF', pages: 31, uploadedBy: 'Prof. Anil Kumar', date: '17 Dec' },
  { id: 'n4', title: 'Syntax Directed Translation', subject: 'Compiler Design', type: 'Doc', pages: 12, uploadedBy: 'Prof. Anil Kumar', date: '09 Dec' },
  { id: 'n5', title: 'TCP Congestion Control', subject: 'Computer Networks', type: 'Slides', pages: 44, uploadedBy: 'Dr. Sneha Rao', date: '16 Dec' },
  { id: 'n6', title: 'IP Addressing & Subnetting', subject: 'Computer Networks', type: 'PDF', pages: 19, uploadedBy: 'Dr. Sneha Rao', date: '05 Dec' },
  { id: 'n7', title: 'Virtualization Fundamentals', subject: 'Cloud Computing', type: 'PDF', pages: 27, uploadedBy: 'Prof. Vikram Das', date: '14 Dec' },
  { id: 'n8', title: 'Agile & Scrum in Practice', subject: 'Software Engineering', type: 'Slides', pages: 33, uploadedBy: 'Dr. Priya Nair', date: '12 Dec' },
  { id: 'n9', title: 'Ethics in AI Systems', subject: 'Professional Ethics', type: 'Doc', pages: 8, uploadedBy: 'Prof. Ravi Menon', date: '08 Dec' },
]

export type Assignment = {
  id: string
  title: string
  subject: string
  due: string
  daysLeft: number
  status: 'pending' | 'submitted' | 'graded'
  marks?: string
}

export const assignments: Assignment[] = [
  { id: 'a1', title: 'Implement a Decision Tree Classifier', subject: 'Machine Learning', due: '24 Dec 2026', daysLeft: 2, status: 'pending' },
  { id: 'a2', title: 'Design a Lexical Analyzer in C', subject: 'Compiler Design', due: '27 Dec 2026', daysLeft: 5, status: 'pending' },
  { id: 'a3', title: 'AWS Deployment Case Study', subject: 'Cloud Computing', due: '30 Dec 2026', daysLeft: 8, status: 'pending' },
  { id: 'a4', title: 'Socket Programming Lab Report', subject: 'Computer Networks', due: '20 Dec 2026', daysLeft: -2, status: 'submitted' },
  { id: 'a5', title: 'SRS Document for Library System', subject: 'Software Engineering', due: '15 Dec 2026', daysLeft: -7, status: 'graded', marks: '18/20' },
  { id: 'a6', title: 'Essay: Data Privacy & Consent', subject: 'Professional Ethics', due: '10 Dec 2026', daysLeft: -12, status: 'graded', marks: '9/10' },
]

export type Slot = { subject: string; room: string; type: 'Lecture' | 'Lab' | 'Tutorial' } | null

export const timeSlots = ['09:00', '10:00', '11:15', '12:15', '14:00', '15:00']

export const timetable: Record<string, Slot[]> = {
  Monday: [
    { subject: 'Machine Learning', room: 'LH-201', type: 'Lecture' },
    { subject: 'Compiler Design', room: 'LH-204', type: 'Lecture' },
    { subject: 'Computer Networks', room: 'LH-201', type: 'Lecture' },
    null,
    { subject: 'ML Lab', room: 'Lab-3', type: 'Lab' },
    { subject: 'ML Lab', room: 'Lab-3', type: 'Lab' },
  ],
  Tuesday: [
    { subject: 'Cloud Computing', room: 'LH-108', type: 'Lecture' },
    { subject: 'Software Engineering', room: 'LH-204', type: 'Lecture' },
    null,
    { subject: 'Professional Ethics', room: 'Seminar Hall', type: 'Lecture' },
    { subject: 'Compiler Design', room: 'LH-204', type: 'Tutorial' },
    null,
  ],
  Wednesday: [
    { subject: 'Computer Networks', room: 'LH-201', type: 'Lecture' },
    { subject: 'Machine Learning', room: 'LH-201', type: 'Lecture' },
    { subject: 'Cloud Computing', room: 'LH-108', type: 'Lecture' },
    { subject: 'Software Engineering', room: 'LH-204', type: 'Lecture' },
    { subject: 'Networks Lab', room: 'Lab-1', type: 'Lab' },
    { subject: 'Networks Lab', room: 'Lab-1', type: 'Lab' },
  ],
  Thursday: [
    { subject: 'Compiler Design', room: 'LH-204', type: 'Lecture' },
    null,
    { subject: 'Machine Learning', room: 'LH-201', type: 'Tutorial' },
    { subject: 'Cloud Computing', room: 'LH-108', type: 'Lecture' },
    { subject: 'Software Engineering', room: 'LH-204', type: 'Lecture' },
    null,
  ],
  Friday: [
    { subject: 'Software Engineering', room: 'LH-204', type: 'Lecture' },
    { subject: 'Computer Networks', room: 'LH-201', type: 'Lecture' },
    { subject: 'Compiler Design', room: 'LH-204', type: 'Lecture' },
    { subject: 'Professional Ethics', room: 'Seminar Hall', type: 'Lecture' },
    { subject: 'Cloud Lab', room: 'Lab-2', type: 'Lab' },
    null,
  ],
}

export const examResults = {
  current: {
    title: 'Mid-Semester Examination — Semester 6',
    published: '19 Dec 2026',
    rows: [
      { code: 'CS601', subject: 'Machine Learning', max: 50, obtained: 46, grade: 'A+' },
      { code: 'CS602', subject: 'Compiler Design', max: 50, obtained: 39, grade: 'A' },
      { code: 'CS603', subject: 'Computer Networks', max: 50, obtained: 43, grade: 'A' },
      { code: 'CS604', subject: 'Cloud Computing', max: 50, obtained: 35, grade: 'B+' },
      { code: 'CS605', subject: 'Software Engineering', max: 50, obtained: 44, grade: 'A' },
      { code: 'HS601', subject: 'Professional Ethics', max: 50, obtained: 47, grade: 'A+' },
    ],
  },
  semesters: [
    { sem: 'Sem 1', sgpa: 8.1 },
    { sem: 'Sem 2', sgpa: 8.4 },
    { sem: 'Sem 3', sgpa: 8.6 },
    { sem: 'Sem 4', sgpa: 9.0 },
    { sem: 'Sem 5', sgpa: 9.1 },
  ],
}

export type Notice = {
  id: string
  title: string
  body: string
  category: 'Academic' | 'Exam' | 'Event' | 'Placement' | 'General'
  date: string
  author: string
  important?: boolean
}

export const notices: Notice[] = [
  { id: 'nt1', title: 'End-Semester Exam Schedule Released', body: 'The end-semester examinations for all UG programs will begin on 12 January 2027. Hall tickets will be available on the portal from 5 January.', category: 'Exam', date: '21 Dec 2026', author: 'Controller of Examinations', important: true },
  { id: 'nt2', title: 'Winter Break: 25 Dec – 1 Jan', body: 'The college will remain closed for winter break. Classes resume on Monday, 4 January 2027. Library will be open 10 AM – 4 PM.', category: 'General', date: '20 Dec 2026', author: 'Registrar Office' },
  { id: 'nt3', title: 'Campus Placement Drive — Infosys & TCS', body: 'Eligible final and pre-final year students must register by 28 December. Minimum 7.0 CGPA with no active backlogs required.', category: 'Placement', date: '19 Dec 2026', author: 'Training & Placement Cell', important: true },
  { id: 'nt4', title: 'TechFest 2027: Call for Volunteers', body: 'Student volunteers are invited for TechFest 2027 organizing committee. Fill the form at the Student Activity Centre before 30 December.', category: 'Event', date: '17 Dec 2026', author: 'Student Council' },
  { id: 'nt5', title: 'Elective Course Registration Open', body: 'Registration for open electives for Semester 7 is now open. Choose up to two electives through the academic portal before 8 January.', category: 'Academic', date: '15 Dec 2026', author: 'Dean of Academics' },
  { id: 'nt6', title: 'Library Due Books Reminder', body: 'Students holding overdue books must return them before the winter break to avoid fines and clearance holds.', category: 'General', date: '12 Dec 2026', author: 'Central Library' },
]

export function attendancePercent(s: { attended: number; total: number }) {
  return Math.round((s.attended / s.total) * 100)
}

export const overallAttendance = Math.round(
  (subjects.reduce((a, s) => a + s.attended, 0) / subjects.reduce((a, s) => a + s.total, 0)) * 100,
)
