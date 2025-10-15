import Head from "next/head"
import StatsGrid from "../../components/stats-grid"
import EnrollmentChart from "../../components/enrollment-chart"
import ActivityList from "../../components/activity-list"

export default function DashboardPage() {
  return (
    <>
      <Head>
        <title>Dashboard</title>
        <meta name="description" content="Admin dashboard overview" />
      </Head>

      <main className="p-6 md:p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-foreground text-pretty">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening at your school.</p>
        </header>

        <section className="mb-6">
          <StatsGrid />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <EnrollmentChart />
          </div>
          <div>
            <ActivityList />
          </div>
        </section>
      </main>
    </>
  )
}
