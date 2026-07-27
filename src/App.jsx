import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Cart from './pages/Cart.jsx'
import Receipt from './pages/Receipt.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Kitchen from './pages/Kitchen.jsx'
import KitchenReceipt from './pages/KitchenReceipt.jsx'

import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/receipt/:id" element={<Receipt />} />
          <Route path="/login" element={<Login />} />
          <Route path="/kitchen-receipt/:id" element={<KitchenReceipt />} />
          <Route path="/kitchen" element={
            <ProtectedRoute><Kitchen /></ProtectedRoute>
          } />
          <Route path="/dashboard/*" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
        </Routes>
      </div>
    </>
  )
}

export default App