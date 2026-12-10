# Pure Luxe — Site vitrine

Site vitrine de **Pure Luxe**, une boutique de mode pour toute la famille (femme, homme, enfants), accessoires, perruques et cheveux, à Pétion-Ville (Haïti).

Projet réalisé dans le cadre du cours *Programmation d'applications web 1* (Université Quisqueya, session 2025-2026).

**Site en ligne : https://pure-luxe.netlify.app/**

## Pages du site
- **Accueil** : carrousel, univers de la boutique, nouveautés, atouts, avis clients
- **À propos** : histoire et valeurs de la boutique
- **Services** : détail de chaque univers, infos pratiques, convertisseur de prix
- **Lookbook** : galerie de looks, filtrable par catégorie
- **Contact** : coordonnées, formulaire, plan d'accès
- **Merci** : page de confirmation après l'envoi du formulaire

## Améliorations JavaScript (examen final)
1. **Filtre du Lookbook** (`js/lookbook.js`) : des boutons affichent seulement les looks de la catégorie choisie (femme, homme, enfants, accessoires, perruques).
2. **Bouton « Retour en haut »** (`js/retour-haut.js`) : il apparaît après un défilement de 300 pixels et ramène en haut de la page.
3. **Convertisseur de prix USD ↔ HTG** (`js/convertisseur.js`) : convertit un montant en dollars ou en gourdes. Le taux (131) est indicatif et se modifie dans une seule constante du fichier.

Le fichier `js/validation.js` valide aussi les champs du formulaire de contact avant l'envoi.

## Technologies
- HTML5 et CSS3
- Bootstrap 5.3 et Bootstrap Icons
- JavaScript (sans bibliothèque)
- Google Fonts : Playfair Display, Montserrat, Great Vibes
- Git, GitHub et Netlify

## Structure du projet
```
pure-luxe/
├── index.html
├── a-propos.html
├── services.html
├── lookbook.html
├── contact.html
├── merci.html
├── css/
│   └── style.css
├── js/
│   ├── validation.js
│   ├── lookbook.js
│   ├── retour-haut.js
│   └── convertisseur.js
└── images/
    ├── accueil/
    ├── a-propos/
    ├── services/
    └── lookbook/
```

## Lancer le projet en local
1. Cloner le dépôt : `git clone <adresse-du-dépôt>`
2. Ouvrir le dossier `pure-luxe` dans Visual Studio Code.
3. Lancer l'extension **Live Server** (clic droit sur `index.html`, puis *Open with Live Server*).

Il n'y a aucune installation à faire.

## Déploiement
Le site est hébergé sur **Netlify**, relié à ce dépôt GitHub : chaque `git push` sur la branche `main` redéploie automatiquement le site.

## Qualité et accessibilité
- Design responsive, testé à 375, 768 et 1024 px
- Pages validées avec le validateur HTML du W3C
- Contrastes de couleurs conformes au niveau AA des WCAG
- Textes alternatifs sur les images, navigation au clavier, animations réduites pour les utilisateurs qui le demandent

## Utilisation de l'IA
J'ai utilisé l'assistant Claude pour générer du code de départ et déboguer. J'ai testé, adapté et compris le code que je remets.

## Remarque
Les avis clients sont des exemples fictifs, destinés à la démonstration.

## Auteur
Ruud Jean Gilles — Université Quisqueya (UNIQ)