"use client"
import useSWR, { mutate } from "swr"
import { fetcher } from "@/../config/fetcher"
import type { Notification } from "@/../config/types"
import { Bell, CheckCheck } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"


export function NotificationBell() {
  const { data } = useSWR<Notification[]>("/api/notifications", fetcher)
  const unread = data?.filter((n) => !n.read).length ?? 0

  const markAllRead = async () => {
    await fetch("/api/notifications/mark-all-read", { method: "POST" }) 
    await mutate("/api/notifications")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background">
        <Bell className="h-5 w-5" aria-hidden="true" />
        {unread > 0 && (
          <span
            aria-label={`${unread} unread notifications`}
            className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-destructive-foreground"
          >
            {unread}
          </span>
        )}
        <span className="sr-only">Open notifications</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          Notifications
          <button
            onClick={markAllRead}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </button>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {data?.length ? (
          data.map((n) => {
            const time = n.createdAt
              ? new Date(n.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : ""
            return (
              <DropdownMenuItem key={n.id} className="flex flex-col items-start">
                <span className="text-sm font-medium">{n.title}</span>
                <span className="text-xs text-muted-foreground">
                  {n.description ? `${n.description} • ` : ""}
                  {time}
                </span>
              </DropdownMenuItem>
            )
          })
        ) : (
          <DropdownMenuItem className="text-sm text-muted-foreground">No notifications</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
