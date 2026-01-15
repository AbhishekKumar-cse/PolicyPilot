import { Header } from "@/components/header";
import { CoverageChart } from "./components/coverage-chart";
import { RajasthanProfile } from "./components/rajasthan-profile";
import { StatsCards } from "./components/stats-cards";
import { VulnerabilityTable } from "./components/vulnerability-table";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <StatsCards />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <CoverageChart />
          </div>
          <RajasthanProfile />
        </div>
        <VulnerabilityTable />
      </main>
    </div>
  );
}
