"use client"
import { Search } from "lucide-react"
import { useState } from "react"

export function SearchBar({
  onSearch,
  placeholder = "Search students, teachers, courses...",
}: {
  onSearch?: (q: string) => void
  placeholder?: string
}) {
  const [q, setQ] = useState("")
  return (
    <form
      className="flex items-center gap-2 w-full max-w-xl"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(q)
      }}
      role="search"
      aria-label="Global Search"
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border bg-background pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 ring-offset-0 ring-ring"
        />
      </div>
      <button
        type="submit"
        className="hidden md:inline-flex h-9 px-3 rounded-md bg-primary text-primary-foreground text-sm"
      >
        Search
      </button>
    </form>
  )
}
