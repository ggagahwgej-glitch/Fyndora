# Fyndora - Premium Curated Shopping & Affiliate Discovery Platform

**Fyndora** is a modern, colorful, lightweight, and fast shopping discovery platform targeting customers throughout India. It showcases carefully curated products from top external shopping platforms (Amazon India, Flipkart, Myntra, AJIO, Nykaa, Tata CLiQ, boAt, etc.) powered directly by **Google Sheets** as a zero-cost, mobile-friendly CMS.

---

## 🌟 Business Model & Core Principles

- **Discovery & Redirection Only:** Fyndora does **not** sell products directly. When visitors click **"BUY NOW"**, they are redirected directly to the retailer's official website using the exact affiliate URL.
- **Retailer Handles Everything:** Payments, order processing, shipping, delivery, returns, refunds, and customer support are handled by the original merchant.
- **Zero Heavy Backend:** No cart, checkout, payment gateway, Supabase, Firebase, or paid database needed.
- **100% Free Tier Compatible:** Runs on Vercel Free Tier with lightning-fast static and dynamic caching.

---

## 📱 Google Sheets Product Management

Manage all products easily on the go from the free **Google Sheets App** (iOS / Android).

### Expected Spreadsheet Columns

| Column | Description | Example |
|---|---|---|
| `id` | Unique product identifier | `001` |
| `category` | Department/Category | `Men's Fashion` |
| `name` | Product title | `Pure Linen Relaxed Fit Casual Shirt` |
| `price` | Price formatted in INR | `₹1,299` |
| `details` | Short description / key features | `100% breathable organic linen shirt...` |
| `images` | 3–5 image URLs separated by commas | `https://img.com/1.jpg,https://img.com/2.jpg` |
| `link` | Outbound affiliate referral link | `https://myntra.com/p/12345?aff_id=fyndora` |
| `active` | Visibility toggle (`TRUE` / `FALSE`) | `TRUE` |
| `updated_at` | Last verification date | `2026-11-29` |

### Optional Bonus Columns
- `featured`: `TRUE` or `FALSE` (Highlights product in the **Trending Finds** section).
- `collection`: `under-499`, `everyday-essentials`, `smart-gadgets`, `fashion-picks`, `home-upgrade`, or `gift-ideas`.
- `retailer`: `Amazon India`, `Flipkart`, `Myntra`, `AJIO`, etc. (Auto-detected if omitted).
- `original_price`: e.g. `₹2,499` (Strikethrough original price if available).
- `badge`: e.g. `Editor's Pick`, `Trending Style`, `Under ₹499`.

---

## 🚀 How to Connect Your Google Sheet

1. Create a Google Sheet with the headers above (or duplicate the [Fyndora Spreadsheet Template](https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit?usp=sharing)).
2. Go to **File > Share > Publish to web**.
3. Under *Link*, select your sheet and change format to **Comma-separated values (.csv)**.
4. Click **Publish** and copy the resulting CSV URL.
5. In your Vercel Dashboard or `.env.local` file, set:
   ```env
   NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?output=csv
   ```
6. Alternatively, open the **`/guide`** page on your live website to test your sheet live and connect it directly in your browser!

---

## 🎨 Visual Design System

- **Palette:** Warm off-white background (`#FAFAF8`), soft lavender (`#8B5CF6`), fresh sky blue (`#0EA5E9`), subtle coral (`#F43F5E`), and soft mint (`#10B981`) on charcoal typography (`#121214`).
- **Typography:** Modern clean sans-serif with strong hierarchy and legible Indian Rupee (`₹`) pricing.
- **Card System:** Rounded 3xl corners, soft shadows, multi-image touch swipe on mobile, hover arrows on desktop, fallback error placeholder, and direct external affiliate button with `rel="nofollow sponsored noopener noreferrer"`.

---

## 🛠️ Technology Stack

- **Framework:** Next.js (App Router with TypeScript)
- **Styling:** Tailwind CSS with custom responsive breakpoints and color extensions
- **Icons:** Lucide React
- **CSV Engine:** PapaParse with sanitization, URL validation, and XSS defense
- **Deployment:** Vercel (Free Tier)

---

## ⚡ Performance, SEO & Accessibility

- **Fast Loading:** Zero heavy dependencies or background video assets.
- **Image Optimization:** Multi-image gallery with lazy loading and instant SVG fallback on broken links.
- **SEO & Social:** OpenGraph metadata, dynamic sitemap (`/sitemap.xml`), robots.txt (`/robots.txt`), and dedicated shareable product URLs (`/product/[id]`).
- **Trust & Compliance:** Dedicated Affiliate Disclosure (`/affiliate-disclosure`), Privacy Policy (`/privacy`), Terms (`/terms`), and price check notices.
- **Accessibility:** Full keyboard navigation, visible focus rings, ARIA roles, and high contrast text.

---

## 💻 Local Development

```bash
# Clone repository
git clone https://github.com/ggagahwgej-glitch/Fyndora.git
cd Fyndora

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the live website.

---

## 📄 License & Attribution

All trademarks, brand names, and logos (Amazon India, Flipkart, Myntra, AJIO, etc.) belong to their respective corporate owners. Fyndora is an independent product discovery platform.
