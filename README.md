# NOVAMART BD

Custom-coded Next.js + Supabase e-commerce starter for Bangladesh. Includes a responsive storefront, sample fashion/lifestyle products, product pages, COD order form, Supabase schema/RLS, admin sign-in, admin product entry and order status management.

## Requirements
- Node.js 20+
- A Supabase account/project
- GitHub account
- Cloudflare account for a free public deployment (recommended route below)

## Run locally
1. Extract this folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Fill in the Supabase project URL and anon/publishable key.
5. In Supabase SQL Editor, run `supabase/schema.sql`.
6. Run `npm run dev` and open http://localhost:3000.

Without Supabase environment variables, the storefront displays sample products, but checkout/admin are not active.

## Create the first admin
1. In Supabase Dashboard > Authentication > Users, create your own user with a strong password.
2. Copy that user's UUID.
3. In SQL Editor run:
   `insert into public.profiles(id,full_name,role) values('YOUR-UUID','Store Admin','admin') on conflict (id) do update set role='admin';`
4. Visit `/admin/login` and sign in.

Never expose a Supabase service-role key in browser code. This starter uses only the public anon key and database RLS.

## Deploy free
For a commercial storefront, do not assume every free tier permits commercial use. Vercel Hobby is documented for personal/non-commercial use. A possible free route is Cloudflare Workers with the OpenNext adapter; check the current Cloudflare plan, terms and usage quotas before launch.

1. Push this project to a private GitHub repository.
2. Create a Cloudflare account and install Node.js 20+ locally.
3. Follow the current Cloudflare Next.js guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
4. For an existing Next.js app using OpenNext, follow: https://opennext.js.org/cloudflare/get-started
5. Set production environment variables in the Cloudflare dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_STORE_NAME`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
6. Deploy using the commands in the adapter guide. Cloudflare assigns a `*.workers.dev` address after successful deployment.

## Before taking real customer orders
This is a starter implementation, not yet a fully audited production commerce system. Before public launch:
- Replace sample photos and products with products you own or have rights to use.
- The included COD checkout uses a database RPC that validates current product price and stock and creates the order atomically.
- Add rate limiting, bot protection, phone validation and order abuse controls.
- Add admin product edit/delete, inventory adjustments, CSV export and invoice printing.
- Complete supplier-order creation workflow, add a proper image upload flow and shipping/courier integration. Supplier records and product sourcing-cost fields are included; supplier dispatch is still a manual workflow.
- Configure real bKash/Nagad merchant checkout only after merchant approval and credentials. Never collect PINs/OTP or claim an unverified payment succeeded.
- Add privacy policy, return/refund policy, delivery terms and business contact information.
- Test RLS with a non-admin account and perform a security review.
- Configure backups/monitoring and check free-tier inactivity/usage limits.

## Current functionality
- Storefront homepage and responsive product grid
- Product detail pages
- Dual-country dropshipping supplier records (Bangladesh and China)
- Supplier cost/currency, estimated shipping/customs costs and delivery lead-time fields
- Admin supplier directory and supplier assignment when adding products
- Supplier-order tracking schema for supplier reference, carrier, tracking number and fulfillment status
- COD order form
- Admin login using Supabase Auth
- Admin-only dashboard role check
- Add products and view recent products
- View orders and update order statuses
- BDT currency display

The starter deliberately does not include fake payment success, fake reviews, or fabricated sales metrics.
