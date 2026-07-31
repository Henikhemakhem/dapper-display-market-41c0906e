import pulls from "@/assets/cat-pulls.jpg";
import pantalons from "@/assets/cat-pantalons.jpg";
import tshirts from "@/assets/cat-tshirts.jpg";
import vestes from "@/assets/cat-vestes.jpg";
import chaussures from "@/assets/cat-chaussures.jpg";

export type CategorySlug = "pulls" | "pantalons" | "tshirts" | "vestes" | "chaussures";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategorySlug;
  image: string;
  featured?: boolean;
}

export const categories: {
  slug: CategorySlug;
  label: string;
  image: string;
  tagline: string;
}[] = [
  { slug: "pulls", label: "Pulls", image: pulls, tagline: "Mailles douces & chaudes" },
  { slug: "pantalons", label: "Pantalons", image: pantalons, tagline: "Coupes ajustées" },
  { slug: "tshirts", label: "T-shirts", image: tshirts, tagline: "Coton premium" },
  { slug: "vestes", label: "Vestes", image: vestes, tagline: "Élégance urbaine" },
  { slug: "chaussures", label: "Chaussures", image: chaussures, tagline: "Cuir & sneakers" },
];

export const categoryLabel = (slug: CategorySlug) =>
  categories.find((c) => c.slug === slug)?.label ?? slug;

const img: Record<CategorySlug, string> = {
  pulls,
  pantalons,
  tshirts,
  vestes,
  chaussures,
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Pull Col Rond Marine",
    description: "Maille côtelée en laine mérinos, chaude et respirante.",
    price: 149,
    category: "pulls",
    featured: true,
  },
  {
    id: "p2",
    name: "Pull Torsadé Crème",
    description: "Tricot torsadé épais, parfait pour les soirées fraîches.",
    price: 169,
    category: "pulls",
  },
  {
    id: "p3",
    name: "Pull Fin Gris Chiné",
    description: "Maille légère à porter sous une veste ou seule.",
    price: 129,
    category: "pulls",
  },
  {
    id: "p4",
    name: "Pantalon Chino Beige",
    description: "Coton stretch, coupe droite confortable au quotidien.",
    price: 139,
    category: "pantalons",
    featured: true,
  },
  {
    id: "p5",
    name: "Pantalon Tailleur Marine",
    description: "Laine froide, pli marqué, allure élégante au bureau.",
    price: 189,
    category: "pantalons",
  },
  {
    id: "p6",
    name: "Jean Slim Noir",
    description: "Denim extensible, taille mi-haute, finition soignée.",
    price: 159,
    category: "pantalons",
  },
  {
    id: "p7",
    name: "T-shirt Coton Blanc",
    description: "Jersey épais 220g, coupe régulière intemporelle.",
    price: 59,
    category: "tshirts",
    featured: true,
  },
  {
    id: "p8",
    name: "T-shirt Oversize Noir",
    description: "Épaules tombantes, coton peigné doux au toucher.",
    price: 69,
    category: "tshirts",
  },
  {
    id: "p9",
    name: "T-shirt Col V Gris",
    description: "Basique essentiel, coton bio certifié.",
    price: 55,
    category: "tshirts",
  },
  {
    id: "p10",
    name: "Blazer Marine Structuré",
    description: "Veste ajustée, doublure satinée, boutons corne.",
    price: 349,
    category: "vestes",
    featured: true,
  },
  {
    id: "p11",
    name: "Veste en Cuir Noire",
    description: "Cuir d'agneau souple, zips métal, style biker.",
    price: 489,
    category: "vestes",
  },
  {
    id: "p12",
    name: "Manteau Long Laine",
    description: "Silhouette droite, laine mélangée, revers larges.",
    price: 429,
    category: "vestes",
  },
  {
    id: "p13",
    name: "Sneakers Cuir Blanches",
    description: "Minimalistes, semelle gomme, confort toute la journée.",
    price: 229,
    category: "chaussures",
    featured: true,
  },
  {
    id: "p14",
    name: "Derbies Cuir Noires",
    description: "Cousu Blake, cuir pleine fleur poli main.",
    price: 289,
    category: "chaussures",
  },
  {
    id: "p15",
    name: "Bottines Chelsea",
    description: "Élastiques latéraux, cuir grainé, semelle crantée.",
    price: 319,
    category: "chaussures",
  },
  {
    id: "p16",
    name: "Chemise Oxford Bleue",
    description: "Tissu oxford respirant, col boutonné classique.",
    price: 119,
    category: "tshirts",
  },
].map((p) => ({ ...p, image: img[p.category as CategorySlug] })) as Product[];

export const formatTND = (value: number) =>
  `${value.toLocaleString("fr-FR", { minimumFractionDigits: 0 })} TND`;
