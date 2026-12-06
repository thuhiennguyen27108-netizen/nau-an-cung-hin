import { createRoot } from "react-dom/client";
import { AppShell } from "@/components/AppShell";
import { AuthView } from "@/views/AuthView";
import { ExploreView } from "@/views/ExploreView";
import { FavoritesView } from "@/views/FavoritesView";
import { FridgeView } from "@/views/FridgeView";
import { HomeView } from "@/views/HomeView";
import { MenuView } from "@/views/MenuView";
import { RecipeDetailView } from "@/views/RecipeDetailView";
import { useLoc } from "./shims/router";

function Routes() {
  const { path, search } = useLoc();
  if (path.startsWith("/cong-thuc/")) return <RecipeDetailView key={path} />;
  switch (path) {
    case "/kham-pha": return <ExploreView key={path + search} />;
    case "/tu-lanh": return <FridgeView />;
    case "/thuc-don": return <MenuView />;
    case "/yeu-thich": return <FavoritesView />;
    case "/dang-nhap": return <AuthView />;
    default: return <HomeView />;
  }
}

createRoot(document.getElementById("root")!).render(<AppShell><Routes /></AppShell>);
