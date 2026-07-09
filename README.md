# Mugasa's Locomodel Store — Design & Architecture

Static HTML/CSS/JS prototype. Port directly to native PHP by replacing
repeated header/footer markup with `include 'partials/header.php'` etc.

## 1. Sitemap

```
/                          index.html              Landing page
/catalog                   catalog.html            Product catalog
/product/:id               product.html            Product detail
/cart                      cart.html               Shopping cart
/payment                   payment.html            Checkout & payment
/transactions              transactions.html       Customer invoice lookup
/articles                  articles.html           Article archive
/article/:slug             article.html            Article detail

/admin/login               admin/login.html        Admin sign-in
/admin/dashboard           admin/dashboard.html    KPI overview
/admin/products            admin/products.html     Product CRUD
/admin/articles            admin/articles.html     Article CRUD
/admin/users               admin/users.html        Customer management
/admin/transactions        admin/transactions.html Payment verification
```

## 2. User Flows

### Customer (no account)
```
Landing → Catalog → Product Detail → Add to Cart → Cart
       → Payment (QRIS / DANA / GoPay / OVO + proof upload)
       → Transaction History (lookup by email, download invoice)
```

### Admin
```
Admin Login → Dashboard
            ├─ Products (add / edit / delete / search)
            ├─ Articles (create / edit / publish / draft)
            ├─ Users (view / activate / deactivate)
            └─ Transactions (verify / change status / export)
```

The `#adminLoginForm` submit handler in `assets/js/main.js` redirects to
`admin/dashboard.html`. Replace with a real PHP session check.

## 3. Navigation Structure

Public header: `Home · Catalog · Articles · Transactions · Cart · Admin`
Public footer: Shop · Account · Support + Admin Login link
Admin sidebar: `Dashboard · Products · Articles · Users · Transactions · Logout`

## 4. Component Hierarchy

```
Page
├── Topbar (announcement + Admin Login link)
├── Header
│   ├── Brand
│   ├── Nav
│   ├── Search input
│   └── Header actions (Cart badge, Admin button, mobile toggle)
├── Page content
│   ├── Hero / Page-head
│   ├── Section blocks
│   │   ├── Section head (eyebrow / title / link)
│   │   └── Grid of Cards (Product or Article)
│   └── Panels, Tables, Forms
└── Footer

Admin Page
├── Sidebar (Brand + grouped nav links)
└── Admin Main
    ├── Admin Top (title + search + actions)
    ├── Stat Grid (4 KPI cards)
    └── Panels (charts, tables, forms)
```

Reusable atoms: `.btn`, `.btn-primary`, `.btn-outline`, `.card`,
`.panel`, `.table`, `.status`, `.chip`, `.qty`, `.pm`, `.stat`, `.avatar`,
`.badge`, `.field`/`.input`/`.select`/`.textarea`, `.pagination`.

## 5. Wireframe Structure (per page)

- **Landing**: Hero (2 cols) → Featured (4-up) → Latest (4-up) → Articles (3-up) → About (2 cols) → Footer.
- **Catalog**: Filters sidebar (260px) + Toolbar (sort/search) + Product grid (3-up) + Pagination.
- **Product Detail**: Gallery + thumbs (left) + Info/price/qty/CTA (right) + Tabs (Description/Specs/Reviews) + Related (4-up).
- **Cart**: Items table (left) + Sticky order summary (right).
- **Payment**: Customer form + method tiles (4-up) + QR area + Upload proof (left) + Order summary (right).
- **Transactions**: Lookup toolbar + table with status pills + Download/Retry actions.
- **Articles**: Category chips toolbar + 3-up card grid + pagination.
- **Article Detail**: Centered 780px column with cover, body, related (3-up).
- **Admin Dashboard**: 4 stat cards + Revenue chart (2/3) + Top products (1/3) + Recent transactions table.
- **Admin CRUD**: Top bar (search + primary action) + filter row + table + inline add/edit form panel below.

## 6. High Fidelity UI Design

- Palette: navy `#0b1d3a`, orange `#ff7a18`, white surfaces on `#f6f8fb` bg.
- Type: Inter (system fallback). 14–16px body, bold headings, tight letter-spacing.
- Radius: 8–16px. Soft `0 6px 18px rgba(11,29,58,.08)` shadow on hover.
- Tokens centralized in `:root` of `assets/css/style.css`.

## 7. Desktop & Mobile Layouts

Desktop ≥1025px is the primary canvas (12-col 1200px container).
Breakpoints in `style.css`:
- ≤1024px: catalog/payment/admin collapse to single column; sidebar becomes a horizontal pill bar.
- ≤720px: mobile nav drawer (`.mobile-toggle`), product grid 2-up, payment methods 2-up.
- ≤480px: grids stack to 1-up.

## 8. JavaScript Features (`assets/js/main.js`)

- Mobile nav toggle (`data-toggle="nav"`).
- Live search (`#searchProduct`, `#searchArticle`, `#adminSearch`).
- Category filter checkboxes (`.filter-check`).
- Sort by name / price (`#sortBy`).
- Gallery thumbnail switcher (`.pd-thumbs .thumb`).
- Quantity selector (`.qty` ± buttons).
- Payment method selector (`.pm`).
- Upload payment proof (`#uploadProof`).
- Form validation (`form[data-validate]`).
- Admin login redirect (`#adminLoginForm` → `dashboard.html`).
- Tabs (`[data-tab]` / `[data-panel]`).

## 9. Porting to PHP

Suggested structure:
```
/public_html
  /assets/css/style.css
  /assets/js/main.js
  /partials/header.php   ← topbar + header markup
  /partials/footer.php
  /partials/admin-sidebar.php
  index.php              ← <?php include 'partials/header.php'; ?> …
  catalog.php
  product.php?id=…
  cart.php
  payment.php
  transactions.php
  articles.php
  article.php?slug=…
  /admin
    login.php
    dashboard.php
    products.php
    articles.php
    users.php
    transactions.php
```

Replace the demo JS redirect in `login.html` with a real PHP session:
```php
session_start();
if ($_SESSION['admin'] ?? false) header('Location: dashboard.php');
```
