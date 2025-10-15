// /components/layout-shell.tsx (UPDATE YOUR EXISTING FILE)
import type React from "react"
import { Sidebar } from "./sidebar"
import { Topbar } from "./topbar/topbar"

export function LayoutShell({ children, role = 'admin' }: { children: React.ReactNode; role?: 'admin' | 'parent' }) {
  return (
    <div className="flex min-h-dvh bg-slate-50">
      <Sidebar role={role} />
      <div className="flex-1 min-w-0">
        <Topbar />
        <main className="mx-auto max-w-screen-2xl p-6">{children}</main>
      </div>
    </div>
  )
}