<div align="center">

# ⚡ NEXORA — AI Analytics Workspace

### *Interactive Data Storytelling & Product Analytics UI*

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://nexora-acdyon-challenge.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![CI](https://img.shields.io/github/actions/workflow/status/punithkarri/nexora-acdyon-challenge/ci.yml?style=for-the-badge&label=CI)](https://github.com/punithkarri/nexora-acdyon-challenge/actions)

> A modern analytics product landing page and interactive workspace preview built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** — deployed live on Vercel.

</div>

---

## 📌 Overview

**NEXORA** (`Turn complex data into clear decisions`) is a UI engineering showcase built for the **Acdyon Challenge**, combining motion-driven storytelling with an interactive analytics workspace preview, trend explanation controls, and responsive SaaS visual hierarchy.

---

## 📸 Live Preview

![NEXORA AI Analytics Workspace](docs/screenshots/nexora-home.png)

*Live deployment verified at [`nexora-acdyon-challenge.vercel.app`](https://nexora-acdyon-challenge.vercel.app/).*

---

## 🏗️ Tech Stack & Architecture

```mermaid
flowchart LR
    Vite["Vite 8 + React 19 + TS"] --> Styles["Tailwind CSS v4"]
    Vite --> Motion["Framer Motion"]
    Vite --> Icons["Lucide React Icons"]
    Vite --> Deploy["Vercel Production Deployment"]
```

- **Framework:** React `^19.2.8` + TypeScript `~6.0.2` + Vite `^8.2.0`
- **Styling & Animation:** Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion (`^13.1.0`), Lucide React
- **CI:** GitHub Actions `.github/workflows/ci.yml` (`npm ci && npm run build`)

---

## ⚙️ Running Locally

```bash
git clone https://github.com/punithkarri/nexora-acdyon-challenge.git
cd nexora-acdyon-challenge
npm install
npm run dev
```

Build and typecheck for production:
```bash
npm run build
npm run preview
```

---

## 👤 Author

**Karri Punith**
- GitHub: [@punithkarri](https://github.com/punithkarri)
- Portfolio: [karri-punith.vercel.app](https://karri-punith.vercel.app/)
- LinkedIn: [linkedin.com/in/karripunith](https://www.linkedin.com/in/karripunith/)
