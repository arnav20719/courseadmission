import { STREAMS } from "@/lib/site";
import { getSiteStats } from "@/lib/site-stats";
import DashboardClient from "./DashboardClient";

export const metadata = {
  title: "Student Dashboard",
};

export default async function DashboardPage() {
  const stats = await getSiteStats();
  return (
    <DashboardClient
      totalColleges={stats.totalColleges}
      totalBscc={stats.totalBscc}
      totalStates={stats.totalStates}
      streamCount={STREAMS.length}
    />
  );
}
