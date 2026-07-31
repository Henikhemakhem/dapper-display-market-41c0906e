import { createFileRoute, Link } from "@tanstack/react-router";
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "@/lib/cart";
import { formatTND } from "@/lib/products";

export const Route = createFileRoute("/panier")({
  head: () => ({
    meta: [
      { title: "Mon panier — Maison Nord" },
      {
        name: "description",
        content: "Consultez votre panier Maison Nord, modifiez les quantités et passez commande.",
      },
      { property: "og:title", content: "Mon panier — Maison Nord" },
      { property: "og:description", content: "Votre sélection de vêtements Maison Nord." },
    ],
  }),
  component: PanierPage,
});

function PanierPage() {
  const { items, setQuantity, remove, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <FiShoppingBag className="mx-auto text-muted-foreground" size={40} />
        <h1 className="mt-6 text-3xl">Votre panier est vide</h1>
        <p className="mt-3 text-muted-foreground">
          Parcourez la collection et ajoutez vos pièces préférées.
        </p>
        <Link to="/produits" search={{}} className="btn-primary mt-8">
          Voir les produits
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="text-4xl">Mon panier</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-4">
          {items.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[96px_minmax(0,1fr)_auto]"
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                width={900}
                height={1100}
                className="aspect-square w-full rounded-xl object-cover"
              />
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold">{product.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{formatTND(product.price)}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center rounded-full border border-border">
                    <button
                      aria-label="Diminuer"
                      onClick={() => setQuantity(product.id, quantity - 1)}
                      className="grid size-9 place-items-center rounded-full transition-colors hover:bg-secondary"
                    >
                      <FiMinus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      aria-label="Augmenter"
                      onClick={() => setQuantity(product.id, quantity + 1)}
                      className="grid size-9 place-items-center rounded-full transition-colors hover:bg-secondary"
                    >
                      <FiPlus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => remove(product.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <FiTrash2 size={14} /> Supprimer
                  </button>
                </div>
              </div>
              <p className="col-span-2 text-right font-display text-lg font-semibold sm:col-span-1">
                {formatTND(product.price * quantity)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-28">
          <h2 className="text-xl">Récapitulatif</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Sous-total</span>
              <span>{formatTND(total)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Livraison</span>
              <span>Offerte</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
              <span>Total</span>
              <span className="font-display text-lg">{formatTND(total)}</span>
            </div>
          </div>
          <Link to="/commande" className="btn-primary mt-6 w-full">
            Commander
          </Link>
          <Link
            to="/produits"
            search={{}}
            className="mt-3 block text-center text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            Continuer mes achats
          </Link>
        </aside>
      </div>
    </div>
  );
}
