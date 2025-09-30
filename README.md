# WASACT

[![CI](https://github.com/33hpS/wasact/actions/workflows/ci.yml/badge.svg)](https://github.com/33hpS/wasact/actions/workflows/ci.yml)

Modern Warehouse / Operations management front‑end: modular React 18 app with code splitting, strict TypeScript domain models, RHF+Zod forms, Tailwind + Radix UI, esbuild production pipeline (hashed assets + auto HTML injection).

## ✨ Features
- React 18 + Suspense + `React.lazy` route code splitting
- TypeScript with strict domain models (`src/types.ts`)
- Form validation via `react-hook-form` + `zod`
- UI components based on Radix primitives + Tailwind + shadcn style utilities
- Centralized toast system, reusable Stat & QuickAction cards
- Error boundary (`ErrorBoundary`) + animated loading fallback
- Production build: esbuild ESM splitting, hashed filenames, automatic HTML injection
- Lightweight storage abstractions (local mock R2 + localStorage utilities)
- ESLint + Prettier configuration

## 🗂 Structure
```
src/
  App.tsx                # Router + lazy loaded pages + ErrorBoundary
  main.tsx               # React root bootstrap
  types.ts               # Domain types (Products, Departments, Records, etc.)
  components/            # Reusable UI + layout + common helpers
  pages/                 # Feature pages (Home, Products, Analytics ...)
  utils/                 # Helpers (r2Storage, calculations, storage)
  hooks/                 # Custom hooks (toast, mobile detection)
  shadcn.css             # Tailwind layer + utilities
scripts/
  build.mjs              # Esbuild config + HTML asset injection
```

## 🚀 Scripts
| Script | Description |
| ------ | ----------- |
| `npm run dev` | Dev watch build with esbuild + HMR EventSource |
| `npm run build` | Production build (hashed assets + HTML injection) |
| `npm run lint` | Lint TypeScript/React code |

## 🧱 Build Details
- Output directory: `dist/`
- Hashed assets: `main-<hash>.js`, `main-<hash>.css`, per-page chunk files
- HTML post-processing replaces `<!-- APP_SCRIPT -->` and `main.css` link with hashed names
- Tree shaking + minify in prod mode

## 🧪 Validation
Build command tested:
```
node scripts/build.mjs --production
```
Result: hashed JS/CSS + injected script & stylesheet in generated `index-*.html`.

## 🔒 Error Handling
`ErrorBoundary` wraps the router and displays a fallback with error message + reload button. Suspense uses a spinner fallback component (`LoadingFallback`).

## 🗄 Data Layer (Mock)
`src/utils/r2Storage.ts` simulates persistence and provides product helpers (`getProduct`, `createProduct`). Extend with real API calls later.

## 🧩 Adding a New Page
1. Create `src/pages/NewFeature.tsx`
2. Export a React component
3. Add a lazy import + `<Route />` in `App.tsx`
4. (Optional) Add navigation link in layout/navbar

## 🧪 Adding Zod Form
```ts
const schema = z.object({
  name: z.string().min(1),
  // ...other fields
})
```
Then:
```ts
const form = useForm({ resolver: zodResolver(schema) })
```

## 🧹 Linting
```
npm run lint
```
Adjust rules in `.eslintrc.cjs`.

## 🛠 Tech Stack
- React 18
- TypeScript
- Esbuild
- TailwindCSS + Radix UI + lucide icons
- react-hook-form + zod
- ESLint + Prettier

## 📦 Deployment
Serve the contents of `dist/` behind any static host (Nginx, GitHub Pages, Cloudflare Pages). Ensure `index-*.html` is served as the entry (you can rename/copy it to `index.html` if host requires a stable filename).

## 🔄 Future Enhancements
- Real API integration layer + query caching
- Authentication & role-based access
- i18n wiring (i18next present, not yet configured globally)
- Accessibility audit pass (landmarks, focus traps)
- Bundle analysis & performance budgets

## 🧾 License
Add a license file if distributing publicly.

---
Made with focus on modularity and fast iteration.
