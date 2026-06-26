// src/app/startups/category/[id]/page.tsx
export const runtime = "edge";
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import { getAllStartups } from "@/data/fetchStartups";
import CategoryPageClient from "@/components/startups/CategoryPageClient";
import { CATEGORY_MAP } from "@/lib/categoryMap";


export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!CATEGORY_MAP[id]) notFound();

  const allStartups = await getAllStartups();

  return <CategoryPageClient id={id} allStartups={allStartups} />;
}