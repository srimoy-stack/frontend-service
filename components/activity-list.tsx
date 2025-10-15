"use client"

import { Card } from "./ui/card"

const staticActivities = [
  {
    id: "1",
    title: "New student registered: Rahul Verma",
    by: "Admin",
    timeAgo: "2 hours ago",
    href: "#",
  },
  {
    id: "2",
    title: "Teacher profile updated: Anjali Sharma",
    by: "System",
    timeAgo: "5 hours ago",
    href: "#",
  },
  {
    id: "3",
    title: "Course added: Advanced Mathematics",
    by: "Admin",
    timeAgo: "1 day ago",
    href: "#",
  },
  {
    id: "4",
    title: "Revenue report generated",
    by: "Finance Bot",
    timeAgo: "2 days ago",
    href: "#",
  },
]

export function ActivityList() {
  const data = staticActivities

  return (
    <Card className="p-4 h-[360px]">
      <h3 className="font-semibold">Recent Activities</h3>
      <div className="mt-3 space-y-4">
        {data.length > 0 ? (
          data.map((a) => (
            <div key={a.id} className="flex items-start gap-3">
              <span
                className="mt-1.5 h-2 w-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <div>
                <a
                  href={a.href ?? "#"}
                  className="text-sm font-medium hover:underline"
                >
                  {a.title}
                </a>
                <div className="text-xs text-muted-foreground">
                  {a.by} • {a.timeAgo}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-sm text-muted-foreground">No activities</div>
        )}
      </div>
    </Card>
  )
}

export default ActivityList
