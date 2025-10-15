export interface FormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  nric: string;
  numberOfChildren: string;
  password: string;
  confirmPassword: string;
  alternativePhoneNumber: string;
  addAlternativePhone: boolean;
}

export type Notification = {
  id: string
  title: string
  description?: string
  createdAt: string 
  read: boolean
}

export type User = {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export type StatItem = {
  id: "students" | "teachers" | "courses" | "revenue" | (string & {})
  label: string
  value: string | number
  delta?: { direction: "up" | "down"; text: string }
  icon?: string
}

export type EnrollmentPoint = { date: string; value: number }

export type ActivityItem = {
  id: string
  title: string
  by: string
  timeAgo: string
  href?: string
}
