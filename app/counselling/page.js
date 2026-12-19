import { getSiteStats } from "@/lib/site-stats";
import CounsellingClient from "./CounsellingClient";

export const revalidate = 3600;

export const metadata = {
  title: "Free Admission Counselling",
  description:
    "Request a free callback from RG Arnav Edu Consultancy for stream selection, college comparison, and BSCC guidance.",
};

export default async function CounsellingPage() {
  const stats = await getSiteStats();
  return (
    <CounsellingClient
      totalColleges={stats.totalColleges}
      totalBscc={stats.totalBscc}
    />
  );
}
