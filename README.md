# Agency AI - Frontend Project

Ce projet est une application web moderne (Single Page Application) développée avec React et Vite. Il s'agit d'une landing page complète pour une agence digitale, incluant des animations fluides, un mode sombre/clair, et un formulaire de contact fonctionnel.

## 🛠️ Technologies Utilisées

*   **React 19** : Bibliothèque JavaScript principale.
*   **Vite** : Outil de construction (bundler) ultra-rapide.
*   **Tailwind CSS v4** : Framework CSS utilitaire pour le style et le design responsive.
*   **Motion (Framer Motion v12)** : Pour des animations fluides et professionnelles au défilement et au survol.
*   **React Hot Toast** : Pour les notifications esthétiques (ex: succès de l'envoi du formulaire).
*   **Web3Forms** : Pour gérer la réception des emails depuis le formulaire de contact sans backend.

---

## 🚀 Historique des Commandes et Installation

Si tu souhaites recréer ce projet ou comprendre comment il a été configuré depuis le départ, voici l'historique complet des commandes utilisées.

### 1. Initialisation du projet
Création du projet avec Vite et le template React standard :
```bash
npm create vite@latest agency-ai -- --template react
cd agency-ai
npm install
```

### 2. Installation de Tailwind CSS v4
Mise en place de Tailwind avec son plugin Vite :
```bash
npm install tailwindcss @tailwindcss/vite
```

**Configuration de Vite (`vite.config.js`) :**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

**Configuration du CSS global (`src/index.css`) :**
```css
@import "tailwindcss";

@theme {
    --color-primary: #5243EF;
}

html {
    scroll-behavior: smooth;
}
```

### 3. Ajout des Bibliothèques Tierces

**Pour les animations fluides :**
```bash
npm install motion
```

**Pour les alertes de notification (Toasts) :**
```bash
npm install react-hot-toast
```

### 4. Lancement du Serveur de Développement
Pour démarrer le projet en local pendant le développement :
```bash
npm run dev
```

---

## 📂 Structure du Projet (Dossier `src/`)

*   **`assets/`** : Contient toutes les images, icônes et le fichier `assets.js` qui exporte les données (logos, équipes, projets).
*   **`components/`** : 
    *   `Navbar.jsx` : Barre de navigation avec bouton de thème.
    *   `Hero.jsx` : Section principale (accueil).
    *   `TrustedBy.jsx` : Bandeau des logos d'entreprises partenaires.
    *   `Services.jsx` & `ServiceCard.jsx` : Section présentant les services.
    *   `OurWork.jsx` : Section portfolio avec les projets récents.
    *   `Meet.jsx` : Section présentant l'équipe.
    *   `ContactUS.jsx` : Formulaire de contact fonctionnel.
    *   `Footer.jsx` : Pied de page avec newsletter et liens sociaux.
    *   `ThemeToggleBtn.jsx` : Bouton permettant de basculer entre le Dark/Light mode.
*   **`App.jsx`** : Composant racine qui assemble toutes les sections et gère l'état global du thème.

---

## ✨ Fonctionnalités Clés Implémentées

1.  **Dark Mode (Mode Sombre) :** Implémenté nativement avec Tailwind (`dark:`) et géré dynamiquement dans `App.jsx` via l'API `localStorage` et la classe `dark` sur la balise `<html>`.
2.  **Animations (Motion) :** Effets de fondu vers le haut (`fade-in-up`), décalage en cascade des éléments enfants (`staggerChildren`), effets au survol sur les cartes.
3.  **Formulaire de Contact Actif :** Envoi des données du formulaire vers une adresse email de réception via l'API Web3Forms.
4.  **Responsive Design :** L'interface s'adapte parfaitement aux mobiles (`sm:`), tablettes (`md:`), et grands écrans d'ordinateur (`lg:`, `xl:`).
