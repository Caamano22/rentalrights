import type { Metadata } from "next";
import { NoticeLetterTool } from "@/components/NoticeLetterTool";

export const metadata: Metadata = {
  title: "Notice-letter generator — rentalrights.ca",
  description:
    "For landlords ending a tenancy in British Columbia or Ontario. Pick the reason, fill in the blanks, and get the wording for the right official form — with the notice period and the deadline that matters. Free. General information, not legal advice.",
};

export default function NoticeLetterPage() {
  return <NoticeLetterTool />;
}
