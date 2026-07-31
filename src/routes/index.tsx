import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FiArrowRight, FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";
import heroImage from "@/assets/hero.jpg";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Nord — Vêtements premium en Tunisie" },
      {
        name: "description",
        content:
          "Découvrez la collection Maison Nord : pulls, pantalons, t-shirts, vestes et chaussures. Livraison partout en Tunisie.",
      },
      { property: "og:title", content: "Maison Nord — Vêtements premium en Tunisie" },
      {
        property: "og:description",
        content: "Collection intemporelle de vêtements premium. Livraison partout en Tunisie.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary/60">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">
              Collection Automne / Hiver
            </p>
            <h1 className="mt-5 text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
              L'élégance simple,
              <br />
              portée chaque jour.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Des pièces essentielles taillées dans des matières nobles. Maison Nord habille votre
              quotidien avec des coupes justes et des prix honnêtes.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/produits" className="btn-primary">
                Découvrir nos produits <FiArrowRight />
              </Link>
              <Link to="/categories" className="btn-outline">
                Nos catégories
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted md:aspect-[5/6]"
          >
            <img
              src={heroImage}
              alt="Mannequin portant un manteau en laine bleu marine Maison Nord"
              width={1600}
              height={1100}
              className="size-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Argumentaire */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:grid-cols-3">
        {[
          { icon: FiTruck, title: "Livraison 48h", text: "Partout en Tunisie, suivi inclus." },
          { icon: FiRefreshCw, title: "Échange 14 jours", text: "Changement de taille offert." },
          { icon: FiShield, title: "Paiement à la livraison", text: "Commandez en toute sérénité." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6">
            <Icon size={22} />
            <h3 className="mt-4 text-lg">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>

      {/* Catégories */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl">Catégories populaires</h2>
          <Link to="/categories" className="link-underline text-sm text-muted-foreground">
            Tout voir
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 3).map((c) => (
            <Link
              key={c.slug}
              to="/produits"
              search={{ categorie: c.slug }}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <img
                src={c.image}
                alt={c.label}
                loading="lazy"
                width={900}
                height={1100}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <h3 className="text-2xl text-white">{c.label}</h3>
                <p className="text-sm opacity-85">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Produits vedettes */}
      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl">Produits vedettes</h2>
          <Link to="/produits" className="link-underline text-sm text-muted-foreground">
            Toute la boutique
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
