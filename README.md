# Chic Threads Boutique

Créer un site web e-commerce vitrine moderne et responsive pour la vente de vêtements avec React.

### Objectif

Développer une boutique en ligne de vêtements avec un design professionnel, moderne et élégant inspiré des grandes marques de mode.

### Technologies

* React.js
* React Router
* CSS moderne ou Tailwind CSS
* Responsive Design (mobile, tablette, desktop)
* Icônes React Icons
* Formulaire de contact et de commande utilisant EmailJS pour l'envoi d'emails

### Pages

#### 1. Accueil

* Hero section avec image de mode attractive
* Slogan marketing
* Bouton "Découvrir nos produits"
* Présentation rapide de la boutique
* Catégories populaires
* Produits vedettes

#### 2. Produits

Afficher les produits sous forme de cartes élégantes contenant :

* Image du produit
* Nom
* Description courte
* Prix en dinars tunisiens (TND)
* Bouton "Ajouter au panier"

#### 3. Catégories

Créer au minimum les catégories suivantes :

* Pulls
* Pantalons
* T-shirts
* Vestes
* Chaussures

Possibilité de filtrer les produits par catégorie.

#### 4. Panier

* Ajouter ou supprimer des produits
* Modifier les quantités
* Calcul automatique du total
* Bouton "Commander"

#### 5. Commande

Lorsqu'un client clique sur "Commander", afficher un formulaire contenant :

* Nom complet
* Téléphone
* Email
* Adresse
* Ville
* Remarque

Après validation :

* Envoyer automatiquement la commande par EmailJS vers : [henikhemakhem1@gmail.com](mailto:henikhemakhem1@gmail.com)
* Inclure dans l'email :

  * Informations du client
  * Liste des produits commandés
  * Quantité
  * Prix unitaire
  * Prix total

Afficher un message :
"Votre commande a été envoyée avec succès."

#### 6. Contact

Créer une page Contact avec :

* Formulaire de contact
* Téléphone
* Email
* Adresse
* Carte Google Maps intégrée

### Navbar

Menu fixe contenant :

* Accueil
* Produits
* Catégories
* Contact
* Panier avec compteur du nombre d'articles

### Footer

* Réseaux sociaux
* Copyright
* Liens rapides
* Coordonnées

### Design

* Style premium et moderne
* Animations douces
* Effets hover élégants
* Couleurs principales :

  * Noir
  * Blanc
  * Bleu foncé
  * Gris clair
* Cartes produits avec ombres modernes
* Boutons élégants avec transitions
* Interface similaire à une boutique de vêtements professionnelle

### Données de démonstration

Ajouter au moins 15 produits répartis sur les différentes catégories avec :

* Nom
* Prix
* Description
* Image

### Bonus

* Recherche de produits
* Tri par prix
* Produits similaires
* Dark Mode
* Animations Framer Motion
* SEO de base
* Performance optimisée

Le projet doit être entièrement fonctionnel, organisé avec des composants React réutilisables, prêt à être déployé sur Netlify ou Vercel.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://dapper-display-market.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/83445f85-395e-4fb8-b050-d81420954d25).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
