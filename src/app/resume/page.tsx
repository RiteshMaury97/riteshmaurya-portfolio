import type { Metadata } from "next";
import { ResumePage } from "@/components/site";
export const metadata: Metadata = { title: "Resume" };
export default function Page() {
  return <ResumePage />;
}
