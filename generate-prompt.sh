#!/bin/bash

cd ~/ecom-web/dham-clothing

# Get file structure
STRUCTURE=$(find . -type f \
  ! -path './.git/*' \
  ! -path './node_modules/*' \
  ! -path './.next/*' \
  ! -path './dist/*' \
  ! -path './.vercel/*' \
  ! -path './repo_dump.txt' \
  | sort)

# Get key file contents
FILES=""
for f in \
  src/app/page.tsx \
  src/app/layout.tsx \
  src/lib/store.ts \
  src/lib/supabase.ts \
  src/lib/authStore.ts \
  src/components/Navbar.tsx \
  src/components/CartDrawer.tsx \
  src/components/ProductCard.tsx \
  src/app/globals.css \
  package.json \
  next.config.ts; do
  if [ -f "$f" ]; then
    FILES="$FILES\n\n========== FILE: $f ==========\n$(cat $f)"
  fi
done

cat > ~/dham-master-prompt.txt << PROMPT
# DHAM CLOTHING — Master Context Prompt
# Paste this at the start of any new Claude session

## PROJECT OVERVIEW
- Name: Dham Clothing
- Type: Production-grade Indian fashion e-commerce website
- Stack: Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS, Zustand, Supabase
- Repo: https://github.com/life-web-arch/dham-clothing
- Branch: master (Vercel watches master for auto-deploy)
- Live URL: https://dham-clothing-58or.vercel.app
- Deployed on: Vercel (free Hobby plan)
- Dev environment: Termux on Android

## WORKFLOW
- All edits are made via cat > EOF commands in Termux
- Always provide COMPLETE file contents (never partial/append)
- After edits: git add -A && git commit -m "message" && git push
- Pushing to master triggers Vercel auto-deploy

## TECH STACK DETAILS
- Next.js 16.1.6 with App Router
- TypeScript strict mode
- Zustand v5 with persist middleware (cart + wishlist saved to localStorage)
- Supabase (auth + orders database)
- CSS via inline styles + globals.css (CSS variables)
- NO Tailwind utility classes in JSX (only globals.css classes like .btn, .label etc)
- Fonts: Cormorant Garamond (serif), Jost (sans) via Google Fonts
- Icons: lucide-react

## CSS VARIABLES (globals.css)
--cream: #F5EFE0
--cream-dark: #EDE3CE
--gold: #C9933A
--gold-dark: #8B5E1A
--maroon: #6B1D1D
--maroon-dark: #3a0e0e
--ink: #1C1C1C
--muted: #8a7f79
--border: rgba(201,147,58,0.22)
--font-serif: Cormorant Garamond
--font-sans: Jost
--nav-h: 72px (60px mobile)

## GLOBAL CSS CLASSES AVAILABLE
.btn .btn-dark .btn-gold .btn-outline .btn-ghost
.input .label .serif .gold .muted .uppercase
.skeleton .toast .page-enter
.hide-mobile .hide-desktop
.animate-fadeUp .animate-fadeIn

## PAGES BUILT
/ — Homepage (hero, marquee, categories, product grid, about, features, newsletter, footer)
/product/[id] — Product detail (gallery, size picker, color, qty, wishlist, care, related)
/collections/[category] — Category pages with sort (festive/wedding/indo-western/daily/evening/new/sale/all)
/search?q= — Search results page
/wishlist — Saved items page
/checkout — 3-step checkout (delivery → payment → review) with coupon codes
/order-success — Order confirmation page
/order/[id] — Order tracking with status steps
/account — User account (orders, wishlist, settings)
/auth — Login/signup/forgot password with Google OAuth
/auth/callback — Supabase OAuth callback route
/about — Brand story page
/size-guide — Size chart page
/admin — Admin dashboard (stats, orders table, products grid)

## COMPONENTS
Navbar — fixed, scroll-aware, search overlay with suggestions, cart/wishlist counts, mobile menu
CartDrawer — slide-in, free shipping progress bar, qty controls, checkout CTA
ProductGrid — filterable by category/tag, hover actions, ratings
ProductCard — reusable card with wishlist, quick add
Toast — global notification component
WhatsAppButton — fixed floating button
AuthProvider — Supabase session listener

## STATE MANAGEMENT (Zustand — src/lib/store.ts)
Cart: addToCart(product, size, color), removeFromCart(id, size), changeQty(id, size, delta), clearCart
Wishlist: toggleWishlist(id), isWishlisted(id), wishlistCount()
UI: openCart/closeCart, openSearch/closeSearch, setSearchQuery
Toast: showToast(message)
Persisted: cart + wishlist via localStorage

## PRODUCTS (12 total in src/lib/store.ts)
1. Gulbahar Anarkali — ₹12,500 — festive — Pure Georgette
2. Chandni Sharara Set — ₹18,900 (sale) — wedding — Banarasi Silk
3. Raat Rani Gown — ₹24,500 — evening — Velvet & Zari
4. Safeda Kurta Dress — ₹6,800 — daily — Chanderi Cotton
5. Zaffran Indo-Western — ₹15,900 (sale) — indo-western — Raw Silk
6. Gulabi Lehenga Set — ₹32,000 — wedding — Tissue Silk
7. Neeli Kaftan Dress — ₹8,500 — daily — Mulmul Cotton
8. Shahi Palazzo Set — ₹11,200 (sale) — festive — Organza
9. Mehndi Coord Set — ₹9,800 — festive — Linen Blend
10. Rani Embroidered Kurta — ₹7,200 — daily — Pure Cotton
11. Amber Dhoti Pants Set — ₹13,500 — indo-western — Crepe Silk
12. Ivory Bridal Lehenga — ₹48,000 (limited) — wedding — Pure Kanjivaram

## COUPON CODES
DHAM10 (10%), DHAM20 (20%), NEWUSER (15%), FESTIVE25 (25%), WEDDING30 (30%)

## SUPABASE
- orders table with RLS enabled
- Auth: email/password + Google OAuth
- .env.local has NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
- Same vars added to Vercel environment variables

## WHAT'S NOT BUILT YET
- Real product images (using CSS gradients as placeholders)
- Razorpay / payment gateway integration
- Email confirmations (Resend)
- Shiprocket integration
- Instagram feed section
- Recently viewed products
- Product reviews/rating submission
- Admin: add/edit/delete products

## KNOWN ISSUES / NOTES
- Vercel on free Hobby plan — cannot change production branch in UI
- Master branch is production branch (not main)
- Use master for all pushes: git push origin master (or just git push)
- @supabase/auth-helpers-nextjs was deprecated, replaced with @supabase/ssr
- All inline styles used (not Tailwind utility classes)
- Template literals in JSX must use string concatenation to avoid Termux EOF corruption

## KEY FILE CONTENTS
$FILES
PROMPT

echo ""
echo "✅ Master prompt generated!"
echo "📄 Saved to: ~/dham-master-prompt.txt"
echo "📏 Size: $(wc -l < ~/dham-master-prompt.txt) lines"
echo ""
echo "To use: cat ~/dham-master-prompt.txt"
echo "Then copy and paste at start of new Claude session"
