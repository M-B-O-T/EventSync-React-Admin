# EventSync Admin

Interface d'administration de **EventSync**, développée avec React Admin. Cette application permet de gérer les événements, les sessions, les intervenants, les salles et les questions.

---

## Fonctionnalités

- Authentification administrateur
- Gestion des événements
- Gestion des sessions
- Gestion des intervenants
- Gestion des salles
- Consultation des questions
- Interface sombre personnalisée

---

## Technologies

- React
- React Admin
- TypeScript
- Material UI
- Vite
- Fetch

---

## Prérequis

- Node.js 20+
- npm ou yarn
- API EventSync en cours d'exécution

---

## Installation

Cloner le projet :

```bash
git clone  https://github.com/M-B-O-T/EventSync-React-Admin.git
```

Accéder au dossier :

```bash
cd eventsync-admin
```

Installer les dépendances :

```bash
npm install
```

---

## Lancer le projet

```bash
npm run dev
```

Par défaut, l'application est disponible sur :

```
http://localhost:5173
```

---

## Build de production

```bash
npm run build
```

Prévisualiser le build :

```bash
npm run preview
```

---

## Structure du projet

```
src/
├── authProvider.ts
├── dataProvider.ts
├── Layout.tsx
├── theme.ts
├── App.tsx
├── login.css
│
├── operations/
│   ├── Event/
│   ├── Session/
│   ├── Speaker/
│   ├── Room/
│   └── Question/
│
└── components/
```

---

## Ressources administrées

| Ressource | Actions |
|-----------|---------|
| Events | Liste, Création, Modification |
| Sessions | Liste, Création, Modification |
| Speakers | Liste, Création, Modification |
| Rooms | Liste, Création, Modification |
| Questions | Consultation |

---

## Authentification

L'application utilise un `authProvider` React Admin.

Le processus de connexion :

1. L'utilisateur saisit ses identifiants.
2. L'API valide les informations.
3. Un token d'authentification est enregistré.
4. Les requêtes suivantes utilisent ce token.

---

## Personnalisation

L'application utilise :

- un thème sombre personnalisé (`theme.ts`)
- un layout personnalisé (`Layout.tsx`)
- une page de connexion personnalisée

---

## Scripts

```bash
npm run dev
```

Démarre le serveur de développement.

```bash
npm run build
```

Construit l'application.

```bash
npm run preview
```

Lance l'aperçu du build.

```bash
npm run lint
```

Analyse le code.

---

## Dépendances principales

- react-admin
- @mui/material
- react-router-dom
- lucide-react

---

## Licence

Projet réalisé dans le cadre de **EventSync**.