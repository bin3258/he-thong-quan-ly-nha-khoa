# Copilot Instructions for AI Agents

This monorepo contains two main projects:
- `quan-ly-nha-khoa/` — Laravel backend (PHP)
- `react-frontend/` — React + TypeScript frontend (Vite)

## Architecture Overview
- **Backend (`quan-ly-nha-khoa/`)**: Follows standard Laravel structure. Key directories:
  - `app/Models/` — Eloquent models (e.g., `User.php`)
  - `app/Http/Controllers/` — Route controllers
  - `database/migrations/` — Schema migrations
  - `database/seeders/` — Seed data
  - `routes/web.php` — Main HTTP routes
  - `config/` — App configuration (CORS, database, etc.)
- **Frontend (`react-frontend/`)**: Vite-powered React app with TypeScript. Key files:
  - `src/App.tsx` — Main app component
  - `src/assets/` — Static assets
  - `vite.config.ts` — Vite config

## Developer Workflows
- **Backend**
  - Run server: `php artisan serve` (from `quan-ly-nha-khoa/`)
  - Run tests: `vendor\bin\pest` or `vendor\bin\phpunit`
  - Migrate DB: `php artisan migrate`
  - Seed DB: `php artisan db:seed`
- **Frontend**
  - Start dev server: `npm run dev` (from `react-frontend/`)
  - Build: `npm run build`
  - Lint: `npm run lint`

## Project-Specific Conventions
- **Backend**
  - Use Eloquent models for DB access; avoid raw queries unless necessary.
  - Controllers are grouped by resource in `app/Http/Controllers/`.
  - Use Laravel's built-in validation and request classes.
  - Configuration is environment-driven via `.env` and `config/`.
- **Frontend**
  - Use functional React components and hooks.
  - TypeScript is enforced; update `tsconfig.app.json` as needed.
  - Styles are in `App.css` and `Style.css`.

## Integration Points
- **API Communication**: Frontend communicates with backend via HTTP API endpoints defined in `routes/web.php` and handled by controllers.
- **CORS**: Configured in `config/cors.php` to allow frontend-backend communication during development.

## Examples
- Add a new model: Create in `app/Models/`, migrate with `php artisan make:migration`, update `routes/web.php` and controller.
- Add a new React page: Create a component in `src/`, add route logic in `App.tsx`.

## References
- See `README.md` in each project for more details.
- Key configs: `config/`, `vite.config.ts`, `.env`

---
For more, see Laravel and Vite documentation. Keep instructions up to date with project structure and workflows.