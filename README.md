## Shero Baig – Portfolio Web App

This is a space-themed, interactive portfolio site for **Shero Baig**, a Computer Science student at the **University of Kansas** (graduating May 2026).  
It highlights software engineering, AI/ML, data science, cybersecurity, and key EECS projects such as **Yapper**, **Minesweeper**, the **Library Management System**, and data science notebooks.

Built with **React + TypeScript + Vite**, the app is fully responsive, uses a glassmorphism / space aesthetic, and is driven by structured profile data in code.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite  
- **Styling**: Custom CSS (glassmorphism + space gradients, responsive layout)  
- **Data**: Profile and project metadata in `src/data/profile.ts`

---

## Features

- **Hero / About**
  - Photo, location, graduation date, GPA, and focus areas (ML, SWE, Data, etc.).
  - Quick actions: Contact, GitHub, and Resume.

- **Skills**
  - Grouped by Languages, Web & Frameworks, Data & Visualization, AI & ML, Tools & Platforms, and Core CS & Systems.

- **Experience**
  - Student IT Technician (KU IT Department).
  - Summer Intern (Speridian Technologies).

- **Projects**
  - **Yapper** – multi-room real-time chat app (React, TypeScript, FastAPI, WebSockets) with a GitHub link.
  - **Minesweeper System Development** – EECS 581 team project with GitHub link.
  - **Library Management Database System** – EECS 447 team project with GitHub link.
  - **EECS 168 / 268 Projects** – foundational and data-structures projects (Python, GitHub links).
  - **Data Wrangling & Visualization** – multiple **Google Colab notebooks** linked from the card.
  - **Cybersecurity Labs** – Kali Linux and security testing work.

- **Academics & Goals**
  - Academic focus chips and selected coursework list (including Data Science).
  - Career goals and graduate school interests (Georgia Tech OMSCS, UT Austin, UPenn).

- **Contact**
  - Email, location, GitHub, LinkedIn, and a **message form** that opens a pre-filled email via `mailto:`.

---

## Running the Project Locally

### Prerequisites

- **Node.js** ≥ 18  
- **npm** (comes with Node)

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Then open the URL printed in the terminal (typically `http://localhost:5173/`).

The app will hot-reload as you edit files in `src/`.

---

## Build for Production

To create an optimized production build:

```bash
npm run build
```

The static assets will be output to the `dist` directory.  
You can preview the production build locally with:

```bash
npm run preview
```

---

## Project Structure (High Level)

- `src/App.tsx` – main layout and sections (hero, skills, experience, projects, academics, contact).  
- `src/data/profile.ts` – strongly typed profile data (personal info, skills, projects, coursework, goals).  
- `src/App.css` – component-level styling and theme (space / neon glass).  
- `src/index.css` – global styles, dark theme, and smooth scrolling.

To update content (skills, projects, links, etc.), you usually only need to edit `src/data/profile.ts`.

---

## Deployment

Any static hosting that supports a Vite build will work, such as:

- Vercel  
- Netlify  
- GitHub Pages (with appropriate `vite.config` base path)

Deployment is typically:

1. Build the app: `npm run build`  
2. Upload or point your hosting provider to the `dist` folder.

