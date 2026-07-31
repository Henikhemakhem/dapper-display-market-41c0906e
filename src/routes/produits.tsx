import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, type CategorySlug } from "@/lib/products";

type Search = { categorie?: CategorySlug; q?: string };

export const Route = createFileRoute("/produits")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    categorie: (search.categorie as CategorySlug) || undefined,
    q: (search.q as string) || undefined,
  }),
  head: () => ({
    meta: [
      { title: "Nos produits — Maison Nord" },
      {
        name: "description",
        content:
          "Parcourez tous les vêtements Maison Nord : pulls, pantalons, t-shirts, vestes et chaussures, prix en TND.",
      },
      { property: "og:title", content: "Nos produits — Maison Nord" },
      {
        property: "og:description",
        content: "Tous les vêtements Maison Nord, filtrables par catégorie et par prix.",
      },
    ],
  }),
  component: ProduitsPage,
});

function ProduitsPage() {
  const { categorie } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"default" | "asc" | "desc">("default");

  const list = useMemo(() => {
    let out = products.filter((p) => (categorie ? p.category === categorie : true));
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      out = out.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      );
    }
    if (sort === "asc") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "desc") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [categorie, query, sort]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14">
      <h1 className="text-4xl">Nos produits</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        {list.length} pièce{list.length > 1 ? "s" : ""} disponible{list.length > 1 ? "s" : ""} —
        prix en dinars tunisiens.
      </p>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => navigate({ search: { categorie: undefined } })}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              !categorie
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-secondary"
            }`}
          >
            Tous
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => navigate({ search: { categorie: c.slug } })}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                categorie === c.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-secondary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit"
              maxLength={60}
              className="field-input pl-9 sm:w-64"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="field-input sm:w-52"
            aria-label="Trier par prix"
          >
            <option value="default">Tri : par défaut</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">
          Aucun produit ne correspond à votre recherche.{" "}
          <Link to="/produits" search={{}} className="link-underline text-foreground">
            Réinitialiser
          </Link>
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
