# BitDev Mempool Workshop

A high-fidelity, neo-brutalist Bitcoin research dashboard and API laboratory developed on behalf of the **BitDev** community. The primary goal of this project is to master the Mempool.space platform and gain hands-on proficiency with its comprehensive API. It empowers BitDev students to explore the Bitcoin protocol through real-time data visualization and interactive analysis tools.

![Bitcoin Banner](https://mempool.space/img/mempool-space-social-share.png)

## Features

- **Advanced Transaction Mapper**: Interactive D3.js force-directed graph to visualize fund flows (Inputs -> TX -> Outputs).
- **Full-Screen Analysis**: Immersive visualization mode for complex transaction audits.
- **Bitcoin CLI Toolset**: Real-time generation of bitcoin-cli commands for every on-chain action.
- **Universal Explorer**: Modular search system for addresses, blocks, and transactions.
- **Lightning Network Insights**: Real-time stats and node rankings from the second layer.
- **Modern Architecture**: Built with Vue 3, Vite, and a clean component-based structure using Vue Router.

## Tech Stack

- **Frontend**: Vue 3 (Composition API)
- **Visuals**: D3.js for interactive graphs
- **Styling**: Tailwind CSS 4.0 with Neo-brutalist design patterns
- **Routing**: Vue Router 4
- **Icons**: Lucide Vue Next
- **API**: Mempool.space REST API

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm / yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Block67/mempool-workshop.git
   cd mempool-workshop
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```text
src/
├── components/
│   ├── explorer/     # Modular API components (Search, Results, Cards)
│   ├── layout/       # Global UI (Navbar, Footer)
│   └── TransactionGraph.vue  # D3.js Logic
├── views/            # Page-level components (Home, Explorer, Transaction)
├── router/           # Navigation logic
└── MempoolClient.ts  # Typed API wrapper
```


## Deployment

The project is configured for automated deployment via GitHub Actions. Every push to the main branch triggers a build and deploys the latest version to GitHub Pages.

Live demo: https://Block67.github.io/mempool-workshop/

## Contributing

Contributions are welcome! If you have ideas for new visualizations or tools for BitDev students, feel free to open a PR.

---

Built by Block67
