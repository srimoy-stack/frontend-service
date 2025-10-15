import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { cn } from "@/../config/utils"

type StatCardProps = {
  title: string
  value: string
  icon?: React.ReactNode
  change: string
  positive?: boolean
}

export function StatCard({ title, value, icon, change, positive = true }: StatCardProps) {
  return (
    <Card className="border bg-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="size-8 rounded-md grid place-items-center bg-muted text-foreground/70">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value} </div>
        <p className={cn("text-xs mt-1", positive ? "text-emerald-600" : "text-rose-600")}>{change}</p>
      </CardContent>
    </Card>
  )
}
