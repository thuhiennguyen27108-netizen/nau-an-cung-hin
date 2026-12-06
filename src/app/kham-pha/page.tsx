import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreView } from "@/views/ExploreView";

export const metadata: Metadata = { title: "Khám phá món ăn" };

export default function Page() {
  // useSearchParams cần Suspense khi build tĩnh
  return <Suspense><ExploreView /></Suspense>;
}
