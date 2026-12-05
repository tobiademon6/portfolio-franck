# Portfolio Professionnel — ADEMON OLOUWA-TOBI Franck

Portfolio personnel haut de gamme, moderne et élégant pour ADEMON OLOUWA-TOBI Franck.

## Technologies

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS**
- **Lucide React** (icônes)

## Démarrage rapide

```bash
# Installation des dépendances
npm install

# Lancement en mode développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview
```

## Personnalisation

### Photographie
Placez votre photo professionnelle dans `public/photo-profil.jpg` et décommentez la balise `<img>` dans `src/components/About.tsx`.

### Curriculum Vitae
Placez votre CV au format PDF dans `public/CV_ADEMON_Franck.pdf`. Les boutons de téléchargement et de consultation seront automatiquement fonctionnels.

### Coordonnées & Formulaire (Variables d'environnement)

Les coordonnées et le formulaire de contact sont gérés via des **variables d'environnement**.

1. Copiez le fichier d'exemple :
   ```bash
   cp .env.example .env.local
   ```

2. Renseignez vos vraies valeurs dans `.env.local` :
   ```env
   VITE_CONTACT_EMAIL=franck.ademon@email.com
   VITE_CONTACT_PHONE=+229 01 23 45 67
   VITE_CONTACT_LINKEDIN=https://linkedin.com/in/ademon-franck
   VITE_CONTACT_LOCATION=Abomey-Calavi, Bénin
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```

3. **Formulaire de contact** : créez un compte gratuit sur [formspree.io](https://formspree.io), créez un formulaire, puis collez l'URL du endpoint dans `VITE_FORMSPREE_ENDPOINT`.

### Certifications
Ajoutez vos certifications dans le tableau `items` de `src/components/Certifications.tsx`.

## Structure du projet

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Certifications.tsx
│   ├── CV.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Identité visuelle

- **Bleu marine** : `#10243A`
- **Doré** : `#C6A15B`
- **Gris clair** : `#F4F6F8`
- **Blanc** : `#FFFFFF`

## Déploiement

Le site peut être déployé sur :
- Vercel
- Netlify
- GitHub Pages
- Tout hébergeur supportant les sites statiques

```bash
npm run build
# Le dossier dist/ contient les fichiers à publier
```

### Variables d'environnement sur Vercel

1. Allez dans votre projet Vercel → **Settings** → **Environment Variables**
2. Ajoutez les variables suivantes (pour Production, Preview et Development) :

| Variable | Exemple | Description |
|----------|---------|-------------|
| `VITE_CONTACT_EMAIL` | `franck@email.com` | Email affiché sur le site |
| `VITE_CONTACT_PHONE` | `+229 01 23 45 67` | Téléphone affiché |
| `VITE_CONTACT_LINKEDIN` | `https://linkedin.com/in/...` | Lien LinkedIn |
| `VITE_CONTACT_LOCATION` | `Abomey-Calavi, Bénin` | Localisation |
| `VITE_FORMSPREE_ENDPOINT` | `https://formspree.io/f/xxxx` | Endpoint du formulaire |
| `VITE_RECAPTCHA_SITE_KEY` | `6Lc...` | Site key reCAPTCHA v3 (publique) |

3. **Redéployez** le projet après avoir ajouté les variables (Deployments → ⋮ → Redeploy).

> **Important** : les variables Vite doivent commencer par `VITE_` pour être accessibles côté client.

### Configuration reCAPTCHA v3 + Formspree

1. **Google reCAPTCHA** → [https://www.google.com/recaptcha/admin](https://www.google.com/recaptcha/admin)
   - Créez une clé de type **reCAPTCHA v3**
   - Domaines autorisés : `localhost` + votre domaine Vercel
   - Notez la **Site key** (publique) et la **Secret key** (privée)

2. **Formspree** → votre formulaire → **Settings** → section CAPTCHA / Spam protection
   - Activez CAPTCHA
   - Collez la **Secret key** Google dans le champ prévu
   - Enregistrez

3. **Variables d'environnement**
   - Local (`.env.local`) et Vercel : `VITE_RECAPTCHA_SITE_KEY=<votre site key>`
   - **Ne mettez jamais** la Secret key dans une variable `VITE_*`

4. Redéployez. Le formulaire exécute reCAPTCHA v3 de façon invisible à chaque envoi.

## Sécurité des variables d'environnement

### Ce qu'il faut savoir

| Type de donnée | Préfixe | Exposé au navigateur ? | OK pour ce projet ? |
|----------------|---------|------------------------|---------------------|
| Email, téléphone, LinkedIn | `VITE_` | Oui | Oui (données publiques) |
| Endpoint Formspree | `VITE_` | Oui | Oui (conçu pour le frontend) |
| reCAPTCHA **Site key** | `VITE_` | Oui | Oui (clé publique) |
| reCAPTCHA **Secret key** | — | Non | Uniquement dans Formspree |
| Clés API secrètes, tokens | — | Non (ne pas utiliser `VITE_`) | Ne pas les mettre ici |

Avec un site **100 % frontend** (Vite + React), toute variable `VITE_*` se retrouve dans le JavaScript public. C’est **normal et intentionnel** pour les coordonnées de contact.

### Mesures déjà en place

- `.gitignore` bloque tous les fichiers `.env*` (sauf `.env.example`)
- Aucun secret réel n’est versionné
- Champ **honeypot** anti-spam dans le formulaire de contact
- Validation côté client + messages d’erreur sécurisés

### Bonnes pratiques Vercel

1. Ne mettez **jamais** de clés secrètes dans des variables `VITE_*`
2. Sur Vercel, limitez les variables sensibles aux environnements nécessaires
3. Activez **reCAPTCHA** dans le tableau de bord Formspree pour renforcer l’anti-spam
4. Vérifiez régulièrement que `.env.local` n’apparaît pas dans `git status`
