import type { Metadata } from "next";
import { InspectionReportTool } from "@/components/InspectionReportTool";

export const metadata: Metadata = {
  title: "Condition inspection report — rentalrights.ca",
  description:
    "Move-in and move-out walkthrough report for British Columbia and Ontario. Rate every room, record meter readings, keys and alarms, and get a signed-ready report both parties keep. Free. General information, not legal advice.",
};

export default function InspectionReportPage() {
  return <InspectionReportTool />;
}
