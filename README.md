# FreelanceHub

A multi-tenant CRM for freelancers — manage clients, projects, and invoices in one place.

> Portfolio project demonstrating senior-level Laravel + React with proper multi-tenancy, dynamic forms, PDF generation, and a polished dashboard.

## Live Demo

**[demo URL — fill in after deploy]**

Click **Try Demo Account** on the login page or sign in directly:

- **Email:** `demo@freelancehub.test`
- **Password:** `demo123`

Demo data is automatically reseeded daily.

## Screenshots

> Add real screenshots here after first deploy.

| Dashboard | Invoice Builder | Client View |
| --- | --- | --- |
| `[screenshot]` | `[screenshot]` | `[screenshot]` |

## Features

- **Dashboard** — total revenue, outstanding amount, active project/client counts, 6-month revenue trend (area chart), project-status mix (donut chart), recent invoices, upcoming deadlines
- **Clients** — search, filter, full CRUD; show page tabs for projects and invoices; deletion blocked while invoices exist
- **Projects** — search, status + client filters; budgets, date ranges, status badges
- **Invoices** — dynamic line items with live total calculation, status workflow (draft → sent → paid), per-user invoice numbering (`INV-{user_id}-{seq}`), one-click PDF download, status summary stats
- **Settings** — name, email, company name, timezone, currency
- **Multi-tenancy** — every query auto-scoped to `auth()->id()` via a global scope; users can never see another user's data

## Tech Stack

| Layer | Choice |
| --- | --- |
| Backend | Laravel 11, PHP 8.5 |
| Frontend | React 18 + Inertia.js |
| Styling | Tailwind CSS + shadcn/ui |
| Charts | react-apexcharts |
| PDF | barryvdh/laravel-dompdf |
| Auth | Laravel Breeze (React) |
| DB | SQLite (local), MySQL/Postgres (prod) |
| Tests | PHPUnit (feature tests on key flows) |

## Local Development

```bash
git clone <repo>
cd crm

# Backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed

# Frontend
npm install
npm run dev   # in another terminal
php artisan serve
```

Open [http://localhost:8000](http://localhost:8000) and click **Try Demo Account**.

### Reset demo data

```bash
php artisan demo:reset
```

This is also scheduled daily at midnight. To run the scheduler locally:

```bash
php artisan schedule:work
```

## Tests

```bash
php artisan test
```

Currently covers:

- `ClientCrudTest` — full CRUD, multi-tenancy isolation, blocked deletion
- `InvoiceCreationTest` — line-item math, validation, sequential numbering
- `DashboardTest` — auth gating, stat payload, tenant scoping
- Plus all auth/profile tests from Breeze

## Architecture Notes

### Multi-tenancy

Each tenant-owned model uses the `BelongsToUser` trait
(`app/Models/Concerns/BelongsToUser.php`) which:

1. Registers a global scope that adds `where user_id = auth()->id()` to every
   query when a user is authenticated.
2. Sets `user_id` automatically on `creating`, so controllers don't have to
   remember to pass it.
3. Skips the scope cleanly in console contexts (seeders, queue workers) where
   `auth()->check()` is false.

### Invoices

`Invoice::generateInvoiceNumber()` produces `INV-{user_id}-{6-digit-seq}` per
user (uniqueness enforced by a composite unique index). `store` and `update`
both wrap line-item replacement in a `DB::transaction` and call
`recalculateAmount()` to roll up totals.

### Demo reset

`app/Console/Commands/ResetDemoData.php` wipes the demo user's clients,
projects, and invoices, then re-runs `ClientSeeder` to repopulate. Scheduled
in `routes/console.php`.

## Deployment

This app runs anywhere PHP 8.2+ runs. Two ready-made paths:

### Railway

A `railway.json` and `nixpacks.toml` are included. Push to GitHub, connect the
repo to Railway, set env vars (`APP_KEY`, `DB_*`), and Railway will build and
deploy. After first deploy, run:

```
php artisan migrate --force
php artisan db:seed --force
```

### Manual / VPS

```bash
composer install --no-dev --optimize-autoloader
npm ci && npm run build
php artisan migrate --force
php artisan db:seed --force
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Point a web server (nginx/Apache) at `public/`. Add a cron entry for the
scheduler:

```
* * * * * cd /path-to-app && php artisan schedule:run >> /dev/null 2>&1
```

## License

MIT
