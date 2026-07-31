import { Link } from "@tanstack/react-router";
import { FiFacebook, FiInstagram, FiTwitter, FiMapPin, FiPhone, FiMail } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-[0.28em]">
            Maison Nord
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Vêtements essentiels, coupes intemporelles et matières nobles, pensés en Tunisie.
          </p>
          <div className="mt-5 flex gap-3">
            {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Réseau social"
                className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest">Liens rapides</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {[
              { to: "/", label: "Accueil" },
              { to: "/produits", label: "Produits" },
              { to: "/categories", label: "Catégories" },
              { to: "/panier", label: "Panier" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest">Catégories</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {["Pulls", "Pantalons", "T-shirts", "Vestes", "Chaussures"].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest">Coordonnées</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5">
              <FiMapPin className="mt-0.5 shrink-0" /> Avenue Habib Bourguiba, Tunis
            </li>
            <li className="flex gap-2.5">
              <FiPhone className="mt-0.5 shrink-0" /> +216 55 123 456
            </li>
            <li className="flex gap-2.5">
              <FiMail className="mt-0.5 shrink-0" /> henikhemakhem1@gmail.com
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Maison Nord. Tous droits réservés.
      </div>
    </footer>
  );
}
