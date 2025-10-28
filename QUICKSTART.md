# Quick Start Guide - PharMed System

## 🚀 Getting Started

### 1. First Time Setup
The dependencies are already installed. Just start the dev server:

```bash
npm run dev
```

### 2. Access the Application
Open your browser and navigate to: **http://localhost:5173**

### 3. Login Credentials

**Admin Account (Full Access)**
- Email: `admin@pharmed.com`
- Password: `admin123`
- Access: Dashboard, Companies, Inventory, Pharmacies, Orders, Returns, Settings

**Inventory Manager Account**
- Email: `manager@pharmed.com`
- Password: `manager123`
- Access: Companies, Inventory

**Sales Clerk Account**
- Email: `clerk@pharmed.com`
- Password: `clerk123`
- Access: Pharmacies, Orders, Returns

## 📋 What You Can Do

### As Admin:
1. **Dashboard** - View analytics, sales charts, top medicines
2. **Companies** - Manage medicine supplier companies
3. **Inventory** - Add/edit medicines, track stock levels
4. **Pharmacies** - Manage pharmacy customers
5. **Orders** - Create and track sales orders
6. **Returns** - Process return requests
7. **Settings** - Manage users and system settings

### As Inventory Manager:
- Manage medicine companies and suppliers
- Maintain inventory and stock levels
- Monitor expiry dates

### As Sales Clerk:
- Manage pharmacy customers
- Create new orders
- Process sales returns

## 🎯 Try These Features

1. **Create a New Order**
   - Login as admin or clerk
   - Go to Orders → New Order
   - Select a pharmacy
   - Add medicines to cart
   - Submit order

2. **Add New Medicine**
   - Login as admin or manager
   - Go to Inventory → Add Medicine
   - Fill in details and save

3. **View Dashboard**
   - Login as admin
   - View statistics and charts on dashboard

## 📁 Project Structure

```
src/
├── api/           - API configuration and mock data
├── components/    - Reusable components (Table, Modal, FormInput)
├── context/       - Authentication context
├── layouts/       - Layout components (Navbar, Sidebar)
├── pages/         - All page components
└── utils/         - Helper functions
```

## 🛠️ Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 💡 Tips

- The app uses **mock data** for demonstration
- All features are fully functional in the UI
- Data is stored in browser localStorage
- Refresh the page to reset to demo data

## 🔧 Troubleshooting

**Issue: Port 5173 already in use**
```bash
# Stop the existing server or use a different port
npm run dev -- --port 3000
```

**Issue: Dependencies missing**
```bash
npm install
```

**Issue: Can't login**
- Make sure you're using the exact demo credentials listed above
- Check browser console for errors

## 📞 Need Help?

Check the main README.md file for detailed documentation.

---

**Enjoy using PharMed! 🎉**
