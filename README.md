# BitDev × Mempool API Workshop

Une interface moderne et pédagogique pour explorer la puissance de l'API [mempool.space](https://mempool.space). Ce projet a été conçu pour les étudiants de **BitDev** afin d'apprendre à consommer des données on-chain et à les visualiser de manière interactive.

## Fonctionnalités

- **Multi-Réseau** : Basculez instantanément entre **Mainnet** et **Signet**.
- **Visualiseur de Résultats** : Transformez les réponses JSON complexes en cartes visuelles lisibles.
- **Graphe de Transaction Interactif** : Visualisation dynamique des entrées (Inputs) et sorties (Outputs) via **D3.js**.
- **Recherche Globale** : Recherchez par adresse, TXID, hash de bloc ou hauteur.
- **Design Neo-Brutaliste** : Une interface à fort contraste, moderne et réactive.
- **Entièrement Typé** : Développé en **TypeScript** pour une robustesse maximale.

## Stack Technique

- **Framework** : [Vue 3](https://vuejs.org/) (Script Setup)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Visualisation** : [D3.js](https://d3js.org/)
- **API Client** : [Axios](https://axios-http.com/)
- **Icons** : [Lucide Vue Next](https://lucide.dev/)

## Installation et Démarrage

### Pré-requis

- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Étapes

1. **Cloner le repository** :
   ```bash
   git clone https://github.com/Block67/bitdev-mempool-workshop.git
   cd bitdev-mempool-workshop
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

4. **Accéder à l'application** :
   Ouvrez votre navigateur sur [http://localhost:5173](http://localhost:5173)

## Documentation API

Pour approfondir vos connaissances sur l'API utilisée dans ce workshop, consultez la documentation officielle :
[Mempool.space API REST (Testnet/FR)](https://mempool.space/fr/testnet/docs/api/rest)

## Auteur

Créé par **[Block67](https://github.com/Block67)** dans le cadre des formations BitDev.

---
*Ce projet est sous licence MIT.*
