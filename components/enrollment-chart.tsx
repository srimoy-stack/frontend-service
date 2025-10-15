"use client"
import useSWR from "swr"
import { fetcher } from "@/../config/fetcher"
import type { EnrollmentPoint } from "@/../config/types"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const dummyData: EnrollmentPoint[] = [
  { date: "Jan", value: 820 },
  { date: "Feb", value: 890 },
  { date: "Mar", value: 950 },
  { date: "Apr", value: 1020 },
  { date: "May", value: 1100 },
  { date: "Jun", value: 1180 },
  { date: "Jul", value: 1245 },
]

export function EnrollmentChart() {
  const { data } = useSWR<EnrollmentPoint[]>("/api/enrollment", fetcher)
  
  const chartData = data || dummyData

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Student Enrollment Trend
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#5b68e8" 
                strokeWidth={3}
                dot={{ fill: '#5b68e8', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export default EnrollmentChart