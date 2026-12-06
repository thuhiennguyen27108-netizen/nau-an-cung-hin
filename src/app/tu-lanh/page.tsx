import type { Metadata } from "next";
import { FridgeView } from "@/views/FridgeView";

export const metadata: Metadata = { title: "Tủ lạnh của tôi" };

export default function Page() {
  return <FridgeView />;
}
