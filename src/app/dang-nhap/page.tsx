import type { Metadata } from "next";
import { AuthView } from "@/views/AuthView";

export const metadata: Metadata = { title: "Đăng nhập / Đăng ký" };

export default function Page() {
  return <AuthView />;
}
