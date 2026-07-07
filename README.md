# 💊 PharmaFlow - Pharmacy Management System

A complete, production-ready **Pharmacy Management System** with AI Voice Assistant, built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, and **PostgreSQL**.

---

## 🎯 Features

### ✅ Complete Modules
- **Authentication** - Login, Forgot Password, Logout
- **Dashboard** - Real-time stats, charts, KPIs
- **Medicine Inventory** - Add, Edit, Delete, View, Search, Filter
- **Barcode Scanner** - Camera scan + manual entry
- **POS / Billing** - Fast checkout with cart, discount, tax, payments
- **Customer Management** - Full CRUD with purchase history
- **Supplier Management** - Full CRUD with business tracking
- **Purchase Management** - Record purchases with auto inventory update
- **Reports & Analytics** - Sales, Profit, Inventory, Low Stock, Expiry, Top Sellers
- **AI Voice Assistant** - Natural language commands, voice I/O
- **Settings** - Profile, Notifications, Security, Appearance, Data & Backup

### 🎨 UI/UX Features
- Modern, premium design with gradients
- Fully responsive (mobile, tablet, desktop)
- Interactive charts (Recharts)
- Global search across all entities
- Real-time notifications
- Toast feedback system
- Smooth animations
- Export to CSV/PDF

---

## 📁 Project Structure

```
pharmaflow/
├── public/
│   └── pharmacy-logo.svg
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── health/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx              # Main app (Login + App shell)
│   ├── components/
│   │   ├── ui/
│   │   │   └── Card.tsx
│   │   ├── screens/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Inventory.tsx
│   │   │   ├── BarcodeScanner.tsx
│   │   │   ├── Billing.tsx
│   │   │   ├── Customers.tsx
│   │   │   ├── Suppliers.tsx
│   │   │   ├── Purchases.tsx
│   │   │   ├── Reports.tsx
│   │   │   ├── AIAssistant.tsx
│   │   │   └── Settings.tsx
│   │   ├── AppShell.tsx          # Sidebar + TopNav + Router
│   │   ├── Sidebar.tsx
│   │   └── TopNav.tsx
│   ├── db/
│   │   ├── index.ts
│   │   └── schema.ts
│   └── lib/
│       ├── db-queries.ts
│       ├── mockData.ts
│       └── types.ts
├── .env
├── .env.example
├── drizzle.config.json
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** installed
- **PostgreSQL** database (or use the bundled setup)
- **npm** or **yarn**

### Installation

```bash
# 1. Clone or download the project
cd pharmaflow

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL

# 4. Run database migrations (if using PostgreSQL)
npx drizzle-kit push

# 5. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Login
- **Email:** `admin@pharmaflow.com`
- **Password:** `demo1234`

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.2.6 (App Router, Turbopack)
- **Language:** TypeScript 5.9
- **UI:** React 19, Tailwind CSS 4.1
- **Charts:** Recharts
- **Database:** PostgreSQL with Drizzle ORM
- **Icons:** Lucide React
- **Utilities:** date-fns, react-hot-toast, uuid

---

## 🎯 Key Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run lint` | Run ESLint |
| `npx drizzle-kit push` | Apply DB schema changes |

---

## 🤖 AI Voice Assistant Features

The AI assistant supports natural language pharmacy commands:

### Queries:
- "Is Paracetamol available?"
- "Which medicines expire this month?"
- "Show today's sales"
- "What's out of stock?"
- "How many strips of Amoxicillin are left?"

### Commands:
- "Reduce Paracetamol by 5"
- "Increase Amoxicillin by 10"
- "Show monthly profit"

Uses **Web Speech API** for voice input/output in Chrome/Edge browsers.

---

## 📝 License

MIT License - feel free to use this project for commercial purposes.

---

## 📞 Support

For questions or support, please open an issue on the repository.

---

**Built with ❤️ for Pharmacy Management**
