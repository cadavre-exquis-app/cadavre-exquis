# 🚀 Guide de déploiement — Cadavre Exquis sur Vercel

## Ce que vous allez faire
Mettre votre application en ligne gratuitement en moins de 15 minutes,
accessible depuis n'importe quel téléphone ou ordinateur dans le monde.

---

## Étape 1 — Créer un compte GitHub (si vous n'en avez pas)

GitHub est l'endroit où vous stockez votre code. Vercel s'y connecte pour déployer.

1. Allez sur **https://github.com**
2. Cliquez **"Sign up"**
3. Entrez votre email, créez un mot de passe
4. Choisissez le plan **gratuit**
5. Confirmez votre email

---

## Étape 2 — Créer un dépôt GitHub

1. Une fois connecté, cliquez le **"+"** en haut à droite → **"New repository"**
2. Nom du dépôt : `cadavre-exquis`
3. Visibilité : **Public** (obligatoire pour le plan gratuit Vercel)
4. Cliquez **"Create repository"**

---

## Étape 3 — Uploader vos fichiers

Sur la page de votre dépôt vide :

1. Cliquez **"uploading an existing file"**
2. Glissez-déposez **tous les fichiers** du dossier `cadavre-exquis-pwa` :
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `vercel.json`
   - Le dossier `icons/` avec tous les fichiers `.png`
3. En bas, cliquez **"Commit changes"**

---

## Étape 4 — Créer un compte Vercel

1. Allez sur **https://vercel.com**
2. Cliquez **"Sign Up"**
3. Choisissez **"Continue with GitHub"** (plus simple)
4. Autorisez Vercel à accéder à GitHub

---

## Étape 5 — Déployer

1. Sur le tableau de bord Vercel, cliquez **"Add New Project"**
2. Cherchez et sélectionnez votre dépôt `cadavre-exquis`
3. Cliquez **"Deploy"**
4. Attendez ~30 secondes ⏳

🎉 **C'est en ligne !** Vercel vous donne une URL du type :
`https://cadavre-exquis.vercel.app`

---

## Étape 6 — Tester sur votre téléphone

1. Ouvrez l'URL sur votre iPhone dans **Safari**
2. Vérifiez que l'app s'affiche bien
3. Pour installer : appuyez **↑ Partager** → **"Sur l'écran d'accueil"**

Sur Android avec Chrome :
1. Ouvrez l'URL
2. Chrome propose automatiquement **"Installer l'application"**
3. Acceptez → l'icône apparaît sur votre écran d'accueil

---

## Comment mettre à jour l'app plus tard

1. Modifiez votre fichier `index.html`
2. Retournez sur GitHub → votre dépôt
3. Cliquez sur `index.html` → icône crayon ✏️ → modifiez → **"Commit changes"**
4. Vercel redéploie automatiquement en ~30 secondes

---

## Optionnel — Ajouter votre propre nom de domaine

Si vous achetez `cadavreexquis.fr` (~12€/an sur OVH ou Namecheap) :

1. Sur Vercel → votre projet → **"Settings"** → **"Domains"**
2. Entrez votre domaine et suivez les instructions DNS
3. Vercel configure le HTTPS automatiquement

---

## En cas de problème

- **L'app ne s'affiche pas** : vérifiez que `index.html` est bien à la racine du dépôt
- **Le service worker ne fonctionne pas** : l'URL doit être en HTTPS (automatique sur Vercel)
- **Les icônes manquent** : vérifiez que le dossier `icons/` est bien uploadé

---

## Votre URL finale

Une fois déployé, notez votre URL ici :

```
Mon app : https://_____________________.vercel.app
```

Partagez cette URL avec vos premiers utilisateurs !
