// /components/sidebar.tsx (UPDATE YOUR EXISTING FILE)
"use client"

import Link from "next/link"
import { useRouter } from "next/router"
import { cn } from "@/../config/utils"
import { ROUTES } from "@/../config/routes"
import { LayoutDashboard, Users2, GraduationCap, FileBarChart, Bell, Settings, Users, Calendar, DollarSign, User } from "lucide-react"

// Configuration for different roles
const SIDEBAR_CONFIGS = {
  admin: {
    title: 'Admin Panel',
    items: [
      { href: ROUTES.ADMIN.DASHBOARD, icon: LayoutDashboard, label: "Dashboard" },
      { href: ROUTES.ADMIN.USERS, icon: Users2, label: "User Management" },
      { href: ROUTES.ADMIN.TEACHERS, icon: Users, label: "Teachers" },
      { href: ROUTES.ADMIN.STUDENTS, icon: GraduationCap, label: "Students" },
      { href: ROUTES.ADMIN.COURSES, icon: GraduationCap, label: "Academic" },
      { href: ROUTES.ADMIN.REPORTS, icon: FileBarChart, label: "Reports" },
      { href: ROUTES.ADMIN.NOTIFICATIONS, icon: Bell, label: "Notifications" },
      { href: ROUTES.ADMIN.SETTINGS, icon: Settings, label: "Settings" },
    ],
  },
  parent: {
    title: 'Parent Portal',
    items: [
      { href: ROUTES.PARENT.DASHBOARD, icon: LayoutDashboard, label: "Dashboard" },
      { href: ROUTES.PARENT.CHILDREN, icon: Users, label: "My Children" },
      { href: ROUTES.PARENT.ATTENDANCE, icon: Calendar, label: "Attendance" },
      { href: ROUTES.PARENT.GRADES, icon: GraduationCap, label: "Grades" },
      { href: ROUTES.PARENT.FEES, icon: DollarSign, label: "Fees" },
      { href: ROUTES.PARENT.NOTIFICATIONS, icon: Bell, label: "Notifications" },
      { href: ROUTES.PARENT.PROFILE, icon: User, label: "Profile" },
    ],
  },
}

export function Sidebar({ role = 'admin' }: { role?: 'admin' | 'parent' }) {
  const router = useRouter()
  const config = SIDEBAR_CONFIGS[role]

  return (
    <aside className={cn("hidden md:flex md:flex-col", "w-64 shrink-0", "sidebar-gradient")} aria-label="Primary">
      <div className="flex items-center gap-2 px-5 pt-5 pb-4">
        <div className="size-7 rounded-lg grid place-items-center bg-white/20 text-white font-semibold">
          <span className="sr-only">Logo</span>
          <div className="size-3 rounded-sm bg-white/90" />
        </div>
        <span className="text-sm font-semibold tracking-wide text-white/90">{config.title}</span>
      </div>

      <nav className="flex-1 px-2 py-2">
        <ul className="space-y-1">
          {config.items.map((it) => {
            const Icon = it.icon
            const active = router.pathname === it.href || router.pathname.startsWith(it.href + '/')
            return (
              <li key={it.label}>
                <Link
                  href={it.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm sidebar-nav-item",
                    active ? "active" : "hover",
                  )}
                >
                  <Icon className="size-4 text-white" aria-hidden />
                  <span className="text-white/95">{it.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 mt-auto">
        <button
          aria-label="Support"
          className="size-9 rounded-full bg-white/15 text-white grid place-items-center shadow-sm"
        >
          <span className="font-semibold text-xs">N</span>
        </button>
      </div>
    </aside>
  )
}