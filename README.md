# FYNDORA — Quality • Reviews • Value

**FYNDORA** is a modern, colorful, lightweight, and fast shopping discovery & consumer review platform tailored for Indian shoppers. It independently researches, filters, and selects only the top 1% highest-rated products across top e-commerce retailers (Amazon India, Flipkart, Myntra, AJIO, Nykaa, Tata CLiQ, boAt, etc.) based on verified 4.5★+ customer reviews, build quality, and honest value-for-money.

---

### 🌟 Brand Positioning & Core Principles

- **Quality • Reviews • Value:** Every product featured on FYNDORA is independently vetted for durable materials, ergonomic design, positive long-term customer feedback, and the lowest/best price-to-performance ratio.
- **Direct Official Store Redirection:** When visitors click **"BUY NOW"**, they are transferred directly to the retailer's official website at standard prices with zero extra markups or middleman fees.
- **Retailer Handles All Operations:** Payments, order processing, shipping, delivery, returns, refunds, and order management are executed directly by the original retailer with full buyer protection.
- **Zero Heavy Backend:** Powered by a lightweight Next.js architecture with private Google Sheets CSV integration for real-time price & catalog synchronization.
- **100% Free Tier Compatible:** Optimized for deployment on **Vercel Free Tier**.

---

### 📱 Private Google Sheets Catalog Management

Manage products seamlessly from the free **Google Sheets app** (iOS / Android).

#### Expected Spreadsheet Columns

| Column | Description | Example |
|---|---|---|
| `id` | Unique item identifier | `001` |
| `category` | Department/Category | `Men's Fashion` |
| `name` | Product title | `Pure Linen Relaxed Fit Casual Shirt` |
| `price` | Price formatted in INR | `₹1,299` |
| `details` | Quality highlights / key features | `100% breathable organic linen shirt...` |
| `images` | 3–5 image URLs separated by commas | `https://img.com/1.jpg,https://img.com/2.jpg` |
| `link` | Outbound verified retailer link | `https://myntra.com/p/12345` |
| `active` | Visibility toggle (`TRUE` / `FALSE`) | `TRUE` |
| `updated_at` | Last verification date | `2026-11-29` |

#### Optional Bonus Columns
- `featured`: `TRUE` / `FALSE` for the **Trending Finds** section.
- `collection`: `under-499`, `everyday-essentials`, `smart-gadgets`, `fashion-picks`, `home-upgrade`, or `gift-ideas`.
- `retailer`: `Amazon India`, `Flipkart`, `Myntra`, `AJIO`, etc. (auto-detected from domain if omitted).
- `original_price`: e.g. `₹2,499` (strikethrough original price if available).
- `badge`: e.g. `4.5★ Rated`, `Top Fabric & Fit`, `Best Value Under ₹499`.

---

### 🚀 How to Connect Your Private Google Sheet

1. In your Google Sheet, publish it to the web as CSV: **File > Share > Publish to web > Select CSV > Publish**.
2. Set the environment variable in your Vercel Dashboard or `.env.local`:
   ```env
   NEXT_PUBLIC_GOOGLE_SHEET_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?output=csv
   ```
3. The website automatically synchronizes live product rows, images, categories, and prices while keeping the spreadsheet backend completely private and invisible to visitors.

---

### 🎨 Visual Design Direction & UI/UX

- **Color Palette:** Warm off-white background (`#FAFAF8`), soft lavender accents (`#8B5CF6`), fresh sky blue (`#0EA5E9`), subtle coral accents (`#F43F5E`), and soft mint (`#10B981`) on rich charcoal typography (`#121214`).
- **Logo:** Ultra HD 8-petal geometric floral bloom with vibrant multi-stop gradients and clean bold **FYNDORA** wordmark (`QUALITY • REVIEWS • VALUE`).
- **Cards & Galleries:** Rounded `3xl` corners, soft shadows, swipeable multi-image gallery on mobile/touch, hover navigation arrows on desktop, fallback error placeholder, and direct external store buttons.
- **Search, Filter & Sort:** Instant client-side search across title, category, description, and retailer; category pill selector; retailer chips; price presets (Under ₹499, ₹500–₹999, ₹1,000–₹2,499, ₹2,500+); and sorting (Price Low to High, Price High to Low, Name A–Z, Latest Updated).

---

### 💻 Local Development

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
