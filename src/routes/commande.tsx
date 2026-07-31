import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { FiCheckCircle } from "react-icons/fi";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { formatTND } from "@/lib/products";

export const Route = createFileRoute("/commande")({
  head: () => ({
    meta: [
      { title: "Finaliser ma commande — Maison Nord" },
      {
        name: "description",
        content:
          "Renseignez vos coordonnées de livraison et validez votre commande Maison Nord en quelques secondes.",
      },
      { property: "og:title", content: "Finaliser ma commande — Maison Nord" },
      { property: "og:description", content: "Validez votre commande Maison Nord." },
    ],
  }),
  component: CommandePage,
});

const SERVICE_ID = import.meta.env["VITE_EMAILJS_SERVICE_ID"] as string | undefined;
const TEMPLATE_ID = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"] as string | undefined;
const PUBLIC_KEY = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] as string | undefined;

function CommandePage() {
  const { items, total, clear } = useCart();
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nom = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telephone = String(data.get("telephone") ?? "").trim();

    if (!nom || !email || !telephone) {
      toast.error("Merci de remplir les champs obligatoires.");
      return;
    }
    if (items.length === 0) {
      toast.error("Votre panier est vide.");
      return;
    }

    const produits = items
      .map(
        (i) =>
          `• ${i.product.name} — ${i.quantity} x ${formatTND(i.product.price)} = ${formatTND(
            i.product.price * i.quantity,
          )}`,
      )
      .join("\n");

    const payload = {
      to_email: "henikhemakhem1@gmail.com",
      nom,
      telephone,
      email,
      adresse: String(data.get("adresse") ?? ""),
      ville: String(data.get("ville") ?? ""),
      remarque: String(data.get("remarque") ?? ""),
      produits,
      total: formatTND(total),
      message: `Nouvelle commande\n\nClient: ${nom}\nTéléphone: ${telephone}\nEmail: ${email}\nAdresse: ${data.get(
        "adresse",
      )}\nVille: ${data.get("ville")}\nRemarque: ${data.get(
        "remarque",
      )}\n\nProduits:\n${produits}\n\nTotal: ${formatTND(total)}`,
    };

    setSending(true);
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error("EmailJS non configuré");
      }
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, { publicKey: PUBLIC_KEY });
      clear();
      setDone(true);
    } catch (err) {
      console.error(err);
      toast.error(
        "L'envoi a échoué. Vérifiez la configuration EmailJS (clés VITE_EMAILJS_*) puis réessayez.",
      );
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <FiCheckCircle className="mx-auto text-foreground" size={44} />
        <h1 className="mt-6 text-3xl">Votre commande a été envoyée avec succès.</h1>
        <p className="mt-3 text-muted-foreground">
          Notre équipe vous contactera très prochainement pour confirmer la livraison.
        </p>
        <Link to="/produits" search={{}} className="btn-primary mt-8">
          Retour à la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="text-4xl">Finaliser ma commande</h1>
      <p className="mt-3 text-muted-foreground">
        Renseignez vos coordonnées, nous vous rappelons pour confirmer.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nom complet *" name="nom" required maxLength={100} />
            <Field label="Téléphone *" name="telephone" required maxLength={20} type="tel" />
            <Field label="Email *" name="email" required maxLength={255} type="email" />
            <Field label="Ville" name="ville" maxLength={80} />
          </div>
          <Field label="Adresse" name="adresse" maxLength={200} />
          <div>
            <label htmlFor="remarque" className="mb-1.5 block text-sm font-medium">
              Remarque
            </label>
            <textarea
              id="remarque"
              name="remarque"
              rows={4}
              maxLength={800}
              className="field-input resize-none"
              placeholder="Taille souhaitée, instructions de livraison…"
            />
          </div>
          <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
            {sending ? "Envoi en cours…" : "Valider la commande"}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-28">
          <h2 className="text-xl">Votre commande</h2>
          {items.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Votre panier est vide.</p>
          ) : (
            <>
              <ul className="mt-4 space-y-3 text-sm">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex justify-between gap-3">
                    <span className="min-w-0 truncate text-muted-foreground">
                      {product.name} × {quantity}
                    </span>
                    <span className="shrink-0">{formatTND(product.price * quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold">
                <span>Total</span>
                <span className="font-display text-lg">{formatTND(total)}</span>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="field-input"
      />
    </div>
  );
}
