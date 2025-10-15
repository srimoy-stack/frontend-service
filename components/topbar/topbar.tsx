"use client"
import { SearchBar } from "./search-bar"
import { NotificationBell } from "./notification-bell"
import { UserMenu } from "./user-menu"

export function Topbar() {
  const handleSearch = (q: string) => {
    console.log("[v0] search submitted:", q)
  }
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="mx-auto max-w-screen-2xl px-6 py-3 flex items-center justify-between gap-4">
        <SearchBar onSearch={handleSearch} />
        <div className="flex items-center gap-2">
          <NotificationBell />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}