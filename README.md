# IMS Inventory MVP

Inventory & GST Invoice Web App for Infinite Medical Solutions.

## Features
- **Inventory Management**: Products, Categories, Stock Tracking.
- **Invoicing**: GST-compliant invoices, PDF generation, Email delivery.
- **Stock Control**: Auto-reduction on sale, manual adjustments.
- **Admin Tools**: CSV Exports, Invoice Deletion (with stock reversal).

## Local Setup

1. **Clone & Install**
   ```bash
   git clone <repo-url>
   cd ims-inventory-mvp
   npm install
   ```

2. **Environment**
   Copy `.env.example` to `.env.local` and fill in your Supabase/SendGrid/PDFMonkey keys.

3. **Database**
   - Create a Supabase project.
   - Run migrations:
     ```bash
     supabase link --project-ref <your-ref>
     supabase db push
     ```
   - Seed data:
     ```bash
     supabase db reset --seed
     ```
     *(Or run SQL from `db/seed.sql` manually)*

4. **Run**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

## Deployment (Vercel)

1. **Connect Repo**: Import `ims-inventory-mvp` into Vercel.
2. **Env Vars**: Set all variables from `.env.example` in Vercel Project Settings.
3. **Deploy**: Push to `main`.

## Admin Access
- **Initial Admin**:
  - Email: `admin@infinitemedical.example` (or as set in `ADMIN_INITIAL_EMAIL`)
  - Password: `ChangeMe123!` (or as set in `ADMIN_INITIAL_PASSWORD`)
- **Rotate Password**:
  - Login -> Click Profile -> Change Password (if implemented) OR use Supabase Auth UI to send password reset email.

## Verification
- Check `/login` loads.
- Login as Admin.
- Create Invoice -> Verify PDF & Email.
- Export CSVs from Dashboard.
