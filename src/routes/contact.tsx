import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Maison Nord Tunis" },
      {
        name: "description",
        content:
          "Contactez Maison Nord : téléphone, email, adresse à Tunis et formulaire de contact en ligne.",
      },
      { property: "og:title", content: "Contact — Maison Nord Tunis" },
      { property: "og:description", content: "Nous écrire, nous appeler ou passer en boutique." },
    ],
  }),
  component: ContactPage,
});

const SERVICE_ID = import.meta.env["VITE_EMAILJS_SERVICE_ID"] as string | undefined;
const TEMPLATE_ID = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"] as string | undefined;
const PUBLIC_KEY = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] as string | undefined;

function ContactPage() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nom = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const contenu = String(data.get("message") ?? "").trim();
    if (!nom || !email || !contenu) {
      toast.error("Merci de remplir tous les champs.");
      return;
    }

    setSending(true);
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error("EmailJS non configuré");
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_email: "henikhemakhem1@gmail.com",
          nom,
          email,
          telephone: String(data.get("telephone") ?? ""),
          message: `Message depuis le site\n\nDe: ${nom} (${email})\nTéléphone: ${data.get(
            "telephone",
          )}\n\n${contenu}`,
        },
        { publicKey: PUBLIC_KEY },
      );
      form.reset();
      toast.success("Votre message a été envoyé avec succès.");
    } catch (err) {
      console.error(err);
      toast.error("L'envoi a échoué. Vérifiez la configuration EmailJS puis réessayez.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-14">
      <h1 className="text-4xl">Contact</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Une question sur une taille, une commande ou une livraison ? Écrivez-nous.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="nom" className="mb-1.5 block text-sm font-medium">
                Nom complet
              </label>
              <input id="nom" name="nom" required maxLength={100} className="field-input" />
            </div>
            <div>
              <label htmlFor="telephone" className="mb-1.5 block text-sm font-medium">
                Téléphone
              </label>
              <input id="telephone" name="telephone" type="tel" maxLength={20} className="field-input" />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
              Email
            </label>
            <input id="email" name="email" type="email" required maxLength={255} className="field-input" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              maxLength={1000}
              className="field-input resize-none"
            />
          </div>
          <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
            {sending ? "Envoi en cours…" : "Envoyer le message"}
          </button>
        </form>

        <div className="space-y-6">
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: FiMapPin, title: "Adresse", text: "12 Avenue Habib Bourguiba, Tunis 1000" },
              { icon: FiPhone, title: "Téléphone", text: "+216 55 123 456" },
              { icon: FiMail, title: "Email", text: "henikhemakhem1@gmail.com" },
              { icon: FiClock, title: "Horaires", text: "Lun – Sam : 9h – 19h" },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-border bg-card p-5">
                <Icon size={20} />
                <h2 className="mt-3 text-base font-semibold">{title}</h2>
                <p className="mt-1 text-sm break-words text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>

          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Carte Maison Nord Tunis"
              src="https://www.google.com/maps?q=Avenue%20Habib%20Bourguiba%2C%20Tunis&output=embed"
              width="100%"
              height="340"
              loading="lazy"
              style={{ border: 0 }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
