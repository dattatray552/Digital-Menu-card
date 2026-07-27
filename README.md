# 🍽️ Digital Menu Pro

Full-featured Digital Menu Card web app with Admin Dashboard, built with React + Vite.

## ✨ Features
- 🏠 Beautiful landing page with hero & featured dishes
- 📋 Dynamic Menu page — search, category filters, veg/non-veg toggle
- 🛒 Cart system with quantity control
- 🧾 Auto-generated **printable bill/receipt** after checkout (with tax calculation)
- 🔐 Admin Login (`admin` / `admin123`)
- 📊 **Admin Dashboard**:
  - Overview: revenue, total orders, today's stats, top-selling items
  - Menu Items: Add / Edit / Delete / Show-Hide items (full CRUD)
  - Categories: Add / Delete categories
  - Orders & Receipts: View, change status, delete, clear all
  - Settings: Edit restaurant name, tagline, address, GST, phone
- 💾 All data saved in browser `localStorage` — works fully offline, no backend needed
- 📱 Fully responsive, dark-gold premium restaurant theme

## 🚀 How to Run (VS Code)

1. Extract this folder and open it in **VS Code**
2. Open terminal in VS Code (`` Ctrl+` ``) and run:
   ```
   npm install
   npm run dev
   ```
3. Open the URL shown in terminal (usually `http://localhost:5173`)

## 🔑 Admin Login
- Username: `admin`
- Password: `admin123`
- Go to `/login` or click "Admin" in navbar

## 📁 Project Structure
```
src/
  components/        → Navbar, ProtectedRoute, dashboard sub-components
  context/           → MenuContext, CartContext, OrderContext (state + localStorage)
  pages/             → Home, Menu, Cart, Receipt, Login, Dashboard
  index.css          → All styling
  App.jsx            → Routes
  main.jsx           → App entry point
```

## 🛠️ Customize
- Edit default menu items/categories in `src/context/MenuContext.jsx`
- Change restaurant info anytime from Dashboard → Settings (no code needed)
- To deploy: run `npm run build` → upload the `dist` folder to Netlify/Vercel

## 📦 Build for Production
```
npm run build
npm run preview
```

Good luck with your submission! 🎉
