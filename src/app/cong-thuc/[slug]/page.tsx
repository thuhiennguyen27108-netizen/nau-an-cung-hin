import type { Metadata } from "next";
import { getRecipe, RECIPES } from "@/lib/recipes";
import { RecipeDetailView } from "@/views/RecipeDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return RECIPES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRecipe(slug);
  return r ? { title: r.name, description: r.description } : { title: "Không tìm thấy công thức" };
}

export default function Page() {
  return <RecipeDetailView />;
}
