# React Starter

A small React template built with Vite. It includes routing, environment validation, API and query patterns, global state, notifications, and a minimal stock-list example to demonstrate how the pieces fit together.

## Getting started

Requires Node.js and Yarn.

```bash
yarn install
cp .env.example .env.local
yarn run:dev
```

Vite prints the local URL when the development server starts.

## Scripts

| Script | Purpose |
| --- | --- |
| `yarn run:dev` | Start the dev server with the `dev` mode |
| `yarn run:stg` | Start the dev server with the `stg` mode |
| `yarn run:prd` | Start the Vite server using its default mode |
| `yarn build:dev` | Build with the `dev` mode |
| `yarn build:stg` | Build with the `stg` mode |
| `yarn build:prd` | Build with the default Vite mode |
| `yarn preview` | Preview the latest production build |
| `yarn lint` | Run Oxlint |

## Environment

Vite environment variables are read from `import.meta.env` and validated in `src/configs/env.config.js` with Zod.

| Variable | Description |
| --- | --- |
| `VITE_APP_ENV` | Application environment: `dev`, `stg`, or `prd` (defaults to `dev`) |
| `VITE_BACKEND_URL` | API base URL (defaults to the included mock backend) |

Use `.env.local` for machine-specific values. Do not commit secrets: variables prefixed with `VITE_` are included in the client bundle.

## Project structure

```text
src/
├── components/       # Reusable UI components
├── configs/          # Environment and app configuration
├── hooks/            # Shared React hooks
├── navigations/      # Route trees and auth-based route selection
├── pages/            # Route-level screens, grouped by page
├── services/         # API client and feature-specific API functions
├── stores/           # Zustand global state
├── utils/            # Shared constants and utilities
├── App.jsx           # Application root
├── index.css         # Tailwind import and global styles
└── main.jsx          # React entry point and providers
```

Current example files:

```text
src/
├── components/SplashScreen.jsx
├── configs/env.config.js
├── hooks/useAuth.js
├── navigations/
│   ├── AuthRoutes.jsx
│   ├── MainRoutes.jsx
│   └── index.jsx
├── pages/
│   ├── Home/index.jsx
│   └── Login/index.jsx
├── services/
│   ├── api.js
│   ├── auth.service.js
│   └── stock.service.js
├── stores/auth.store.js
└── utils/constants.js
```

## Conventions

- Keep route screens in `src/pages/<PageName>/index.jsx`.
- Use PascalCase for React component names and `use`-prefixed camelCase for hooks (for example, `useAuth.js`).
- Put feature API functions in `src/services/<feature>.service.js` and export named functions (for example, `getStocks`).
- Import the shared Axios client only inside `src/services`. Pages and components should call service functions instead of importing `api.js`.
- Use TanStack Query for server state and request lifecycle; use Zustand for shared client state.
- Keep app-wide configuration in `src/configs`, shared constants/utilities in `src/utils`, and reusable UI in `src/components`.
- Use Tailwind utility classes for component styling; keep global rules in `src/index.css`.
- Use single quotes, two-space indentation, and semicolons, matching `.prettierrc`.

## Libraries

- **React 19** and **Vite** — UI and development/build tooling
- **React Router** — client-side routing
- **TanStack Query** — server-state fetching and caching
- **Axios** — HTTP client, centralized in `src/services/api.js`
- **Zustand** — lightweight global state
- **Sonner** — toast notifications
- **Zod** — environment validation
- **Tailwind CSS 4** — utility-first styling
- **Oxlint** — linting

The Home page and stock service are a small example feature using the configured mock API. Replace or remove them when bootstrapping your own app.
