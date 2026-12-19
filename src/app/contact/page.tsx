import type { Metadata } from "next";
import { ContactPage } from "@/components/site";
export const metadata: Metadata = { title: "Contact" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;
  return <ContactPage sent={sent} />;
}
