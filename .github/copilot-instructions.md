# Copilot Instructions for `usuarios-crud` (React + Vite)

## Project Overview
- This is a React SPA scaffolded with Vite, focused on user CRUD operations.
- Main UI logic is in `src/` with pages in `src/pages/` and reusable components in `src/components/`.
- Entry point: `src/main.jsx` mounts `App` from `src/App.jsx`.
- Routing and state management are handled locally (no Redux/MobX detected).

## Key Architectural Patterns
- **Pages**: Each CRUD view (list, create, edit, details) is a separate file in `src/pages/`.
- **Components**: UI elements (forms, lists, navbars) are in `src/components/` and reused across pages.
- **Layout**: Shared layout/navigation is in `src/components/Layout.jsx` and `Navbar.jsx`.
- **Assets**: Static images/icons are in `src/assets/` and `public/`.

## Developer Workflows
- **Start Dev Server**: `npm run dev` (Vite hot-reloads changes)
- **Build for Production**: `npm run build`
- **Preview Production Build**: `npm run preview`
- **Lint**: `npm run lint` (uses ESLint, config in `eslint.config.js`)
- No test scripts or test files detected; add tests in `src/__tests__/` if needed.

## Conventions & Patterns
- **Component Naming**: PascalCase for components, camelCase for props and variables.
- **Props**: Pass props explicitly; avoid context unless necessary.
- **CSS**: Use CSS modules or import global styles from `App.css`/`index.css`.
- **File Structure**: Keep pages in `src/pages/`, components in `src/components/`, assets in `src/assets/`.
- **No TypeScript**: Project is JavaScript-only; do not introduce TypeScript unless requested.

## Integration Points
- **Vite Plugins**: Uses `@vitejs/plugin-react` (see `vite.config.js`).
- **ESLint**: Configured via `eslint.config.js` for code quality.
- **No backend/API integration detected**; add API calls in pages/components as needed.

## Example: Adding a New Page
1. Create `src/pages/NewPage.jsx`.
2. Add route logic in `App.jsx` or main router file.
3. Use/reuse components from `src/components/`.

## References
- `src/App.jsx`: Main app logic and routing.
- `src/pages/`: CRUD page implementations.
- `src/components/`: UI building blocks.
- `README.md`: Basic project info.

---

**Update this file if you add new workflows, conventions, or architectural changes.**
