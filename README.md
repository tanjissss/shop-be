# Shop for Less — catalogue public + administration

A responsive stock catalogue (not an online shop) built with Next.js and Supabase.

## Included
- Public catalogue at `/` with product photos, prices, descriptions, categories, stock labels and search.
- Private admin area at `/admin` with Supabase email/password login.
- Create, edit, hide, show and delete products.
- Upload product photos to Supabase Storage or paste an image URL.
- Shared online database: changes are stored in Supabase and are visible to visitors.
- No cart, checkout, payment or online ordering.

## 1. Create the Supabase database
1. Create a free project at https://supabase.com/.
2. Open **SQL Editor → New query**.
3. Copy and run the complete file `supabase/schema.sql`.
4. Open **Project Settings → API** and copy the Project URL and `anon` / publishable key.
5. In **Authentication → Users**, add your own admin user with your email and a strong password. Keep public signups disabled. Do not share the password.

Important security note: this starter restricts write operations to authenticated Supabase users. Only create accounts for people who should administer the catalogue. The anon key is intended to be public; never put a Supabase service-role key in the website.

## 2. Configure the website
1. Copy `.env.example` to `.env.local`.
2. Fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Install Node.js 20 or newer.
4. In this folder run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000. The public catalogue is `/`; the admin dashboard is `/admin`.

## 3. Publish online with Vercel
1. Create a GitHub repository and upload the contents of this folder (not the ZIP file itself).
2. Import that repository at https://vercel.com/new.
3. Add the two environment variables from `.env.local` in Vercel → Project Settings → Environment Variables.
4. Deploy. Your public website URL is the catalogue link to share with customers.
5. In Supabase → Authentication → URL Configuration, set **Site URL** to your Vercel domain (for example `https://your-shop.vercel.app`). Add that domain to **Redirect URLs** too if needed.

## 4. Daily use
- Visit `your-domain/admin` and sign in.
- Click **Ajouter un produit** to create an item.
- Add a title, category, price, quantity, description and image.
- Edit stock whenever an item sells. Set stock to `0` to show it as sold out.
- Turn visibility off to hide an item without deleting it.
- Public visitors can browse and search, but cannot edit stock or prices.

## Notes
- Prices are shown in euros.
- Product image uploads are limited to 5 MB and common image formats.
- This is a catalogue only; customers cannot place or pay for orders through it.
- The admin dashboard is intentionally simple and mobile-friendly.
