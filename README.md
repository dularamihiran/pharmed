# Pharmacy Management System (PharMed)

A comprehensive pharmacy management system built with React.js, Vite, Tailwind CSS, and modern web technologies.

## 🚀 Features

### Core Modules
- **Dashboard & Reports** - Visual analytics with charts and statistics
- **Medicine Companies Management** - Manage supplier companies and purchase orders
- **Inventory Management** - Track medicines, stock levels, and expiry dates
- **Pharmacies Management** - Manage pharmacy customers
- **Orders & Sales** - Create and track sales orders
- **Sales Returns** - Handle product returns and refunds
- **Settings & User Management** - Manage users and system settings

### Role-Based Access Control
- **Admin** - Full system access
- **Inventory Manager** - Manage inventory and companies
- **Sales Clerk** - Handle orders, pharmacies, and returns

## 🛠️ Tech Stack

- **Framework:** React.js 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM v6
- **Charts:** Recharts
- **HTTP Client:** Axios
- **State Management:** React Context API
- **Notifications:** React Hot Toast

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🧑‍💻 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔐 Demo Credentials

For testing, use these credentials:

- **Admin:** admin@pharmed.com / admin123
- **Inventory Manager:** manager@pharmed.com / manager123
- **Sales Clerk:** clerk@pharmed.com / clerk123

## 📱 Features Overview

### Authentication
- Login with role-based redirect
- Protected routes
- Session management

### Dashboard (Admin)
- Statistics cards
- Sales/purchases charts
- Top selling medicines

### All Modules
- CRUD operations
- Search and filtering
- Responsive design
- Role-based access

## 🎨 UI Components

- Table (sortable, searchable, paginated)
- Modal dialogs
- Form inputs with validation
- Toast notifications

## 🚢 Production Build

```bash
npm run build
```

Output will be in the `dist` folder.

---

**Built with ❤️ using React + Vite + Tailwind CSS**

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
