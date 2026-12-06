import type { Metadata } from "next";
import { FavoritesView } from "@/views/FavoritesView";

export const metadata: Metadata = { title: "Món yêu thích" };

export default function Page() {
  return <FavoritesView />;
}
