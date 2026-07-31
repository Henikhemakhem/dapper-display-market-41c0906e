import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Catégories — Maison Nord" },
      {
        name: "description",
        content:
          "Pulls, pantalons, t-shirts, vestes et chaussures : explorez les catégories de la boutique Maison Nord.",
      },
      { property: "og:title", content: "Catégories — Maison Nord" },
      {
        property: "og:description",
        content: "Explorez les cinq catégories de vêtements de la boutique Maison Nord.",
      },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14">
      <h1 className="text-4xl">Catégories</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Choisissez une catégorie pour filtrer instantanément la boutique.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.slug).length;
          return (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <Link
                to="/produits"
                search={{ categorie: c.slug }}
                className="group card-elevated block overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={c.image}
                    alt={c.label}
                    loading="lazy"
                    width={900}
                    height={1100}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <h2 className="text-xl">{c.label}</h2>
                    <p className="text-sm text-muted-foreground">{c.tagline}</p>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                    {count}
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
