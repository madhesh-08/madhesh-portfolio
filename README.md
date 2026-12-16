# Madhesh B — Personal AI/ML Engineer Portfolio

A modern, responsive developer portfolio built for **Madhesh B** (Computer Science Engineering — AI & ML undergraduate at DMI College of Engineering, Chennai). Designed with a deep-navy dark theme, purple and electric-blue accents, glassmorphism cards, subtle Framer Motion reveals, and an animated neural-constellation hero canvas.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Animations:** Framer Motion + HTML5 Canvas (respects `prefers-reduced-motion`)

## Getting Started

### Prerequisites

- Node.js (v18+ or LTS recommended) and `npm`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

### Production Build

```bash
# Build optimized production assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Updating Content & Adding Real Projects

All portfolio data lives in a single file: [`src/data/portfolioData.js`](src/data/portfolioData.js).

### Adding Projects

By default, the **Projects** section renders clearly marked placeholder slots without fabricated repositories or descriptions. To add a real project:

1. Open `src/data/portfolioData.js` and locate the `PROJECTS` array.
2. Update an entry (or add a new object) with `isPlaceholder: false`:

```js
{
  id: 'my-ml-project',
  isPlaceholder: false,
  title: 'Your Real Project Title',
  category: 'Machine Learning / Python',
  summary: 'Concise description of what the project does and the problem it solves.',
  techStack: ['Python', 'Jupyter Notebook', 'Scikit-learn'],
  githubUrl: 'https://github.com/your-username/your-repo',
  liveUrl: 'https://your-demo-url.com', // optional, or set to null
}
```

## Contact Form Configuration (Optional)

Out of the box, the contact form is transparent: when no backend endpoint is configured, submitting opens the visitor's default email client (`mailto:madheshaiml@dmice.ac.in`) with the subject and message pre-filled.

To enable direct web form submissions (e.g., via Formspree or Web3Forms):

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_CONTACT_FORM_ENDPOINT` to your endpoint URL:
   ```env
   VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. Restart `npm run dev` or rebuild with `npm run build`.
