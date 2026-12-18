# Setup
1. `npm install`
2. Supabase project එකක් හදලා SQL Editor එකේ `supabase/schema.sql` run කරන්න.
3. `.env.example` copy කරලා `.env.local` නමින් save කර values දාන්න.
4. Email: resend.com එකෙන් API key එකක් ගන්න. Domain verify නොකර test කරනවා නම් MAIL_TO ඔයාගේ Resend account email එක විය යුතුයි.
5. `npm run dev` → http://localhost:3000

# වෙනස් කිරීම්
- පාට: `src/app/theme.css`
- නම, logo, images, contact: `src/config/site.ts`
- Features, FAQ, solutions: `src/lib/content.ts`
