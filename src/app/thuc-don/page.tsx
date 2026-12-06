import type { Metadata } from "next";
import { MenuView } from "@/views/MenuView";

export const metadata: Metadata = { title: "Thực đơn" };

export default function Page() {
  return <MenuView />;
}
