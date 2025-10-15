"use client"
import useSWR from "swr"
import { fetcher } from "@/../config/fetcher"
import type { User } from "@/../config/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"


function AvatarCircle({ name }: { name?: string }) {
  const initials =
    name
      ?.split(" ")
      .map((p) => p[0])
      .join("")
      .toUpperCase() || "U"
  return (
    <div className="h-8 w-8 rounded-full bg-primary/10 text-primary grid place-items-center text-xs font-semibold">
      {initials}
      <span className="sr-only">User avatar</span>
    </div>
  )
}

export function UserMenu() {
  const { data: user } = useSWR<User>("/api/me", fetcher)

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    location.reload()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-3 rounded-md border bg-background px-2 py-1.5">
        <AvatarCircle name="{user?.name}" />
        <div className="hidden sm:flex flex-col items-start">
          <span className="text-sm font-medium leading-none">Srimoy</span>
          <span className="text-xs text-muted-foreground">{user?.role}</span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
