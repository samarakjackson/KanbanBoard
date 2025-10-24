# Vite + React + TypeScript Boilerplate

This project is a minimal boilerplate set up with:

- Vite (React + TypeScript)
- Tailwind CSS
- Zustand for state management

What I added/changed

- Added `tailwind.config.cjs` and `postcss.config.cjs`.
- Injected Tailwind directives into `src/index.css`.
- Created a small Zustand store at `src/store/useStore.ts` and updated `src/App.tsx` to use it.

Files to look at

- `src/store/useStore.ts` — simple counter store (count, increment, reset).
- `src/App.tsx` — Tailwind + Zustand UI demonstrating the store.
- `tailwind.config.cjs`, `postcss.config.cjs`, `src/index.css` — Tailwind wiring.

How to run

Open a terminal in the project root and run:

```bash
# install deps (if you haven't already)
npm install

# start dev server
npm run dev
```

Dev server will typically be available at http://localhost:5173

Build & Preview

```bash
# build (production)
npm run build

# serve build locally
npm run preview
```

Next steps / suggestions

- Add `idb` (or another wrapper) if you want to persist Zustand state to IndexedDB.
- Add tests and linting rules to match your team's conventions.
- If you want TypeScript helpers for Zustand selectors, consider re-exporting the store type from `src/store`.

If you'd like, I can:
- Wire up IndexedDB persistence for the store.
- Add a small e2e or unit test.
- Replace `src/App.css` with Tailwind-only styles.


