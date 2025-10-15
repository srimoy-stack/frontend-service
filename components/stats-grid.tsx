"use client"
import { StatCard } from "./stat-card"
import { GraduationCap, Users2, BookOpen, BarChart3 } from "lucide-react"
import type React from "react"

const iconMap: Record<string, React.ReactNode> = {
  students: <GraduationCap className="size-4" />,
  teachers: <Users2 className="size-4" />,
  courses: <BookOpen className="size-4" />,
  revenue: <BarChart3 className="size-4" />,
}

const staticStats = [
  {
    id: "students",
    label: "Students",
    value: 1245,
    delta: { text: "+5% from last month", direction: "up" },
  },
  {
    id: "teachers",
    label: "Teachers",
    value: 48,
    delta: { text: "+2% from last month", direction: "up" },
  },
  {
    id: "courses",
    label: "Active Courses",
    value: 32,
    delta: { text: "-1% from last month", direction: "down" },
  },
  {
    id: "revenue",
    label: "Revenue",
    value: "$45K",
    delta: { text: "+8% from last month", direction: "up" },
  },
]

export function StatsGrid() {
  const data = staticStats

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {data.map((s) => (
        <StatCard
          key={s.id}
          title={s.label}
          value={String(s.value)}
          icon={iconMap[s.id] ?? null}
          change={s.delta?.text ?? ""}
          positive={s.delta?.direction !== "down"}
        />
      ))}
    </section>
  )
}

export default StatsGrid
