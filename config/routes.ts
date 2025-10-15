// /config/routes.ts
export const ROUTES = {
  HOME: '/',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  PUBLIC: {
    ABOUT: '/about',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    TEACHERS: '/admin/teachers',
    STUDENTS: '/admin/students',
    COURSES: '/admin/courses',
    REPORTS: '/admin/reports',
    SETTINGS: '/admin/settings',
    NOTIFICATIONS: '/admin/notifications',
  },
  PARENT: {
    DASHBOARD: '/parent/dashboard',
    CHILDREN: '/parent/children',
    ATTENDANCE: '/parent/attendance',
    GRADES: '/parent/grades',
    FEES: '/parent/fees',
    NOTIFICATIONS: '/parent/notifications',
    PROFILE: '/parent/profile',
  },
} as const

// Just this simple array
export const PUBLIC_ROUTES = [
  '/',
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/about',
]