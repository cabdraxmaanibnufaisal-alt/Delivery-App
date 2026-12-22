import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import {Navbar} from './components/Navbar'
import {ProtectedRoute} from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import DashboardLayout from './components/DashboardLayout'
import Footer from './components/Footer'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import {Admin} from './pages/Admin'
import AdminOrders from './pages/AdminOrders'
import AdminRestaurants from './pages/AdminRestaurants'


export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                 <Route path="/menu" element={<Menu />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/menu/:id" element={<Menu />} />
                <Route path="/cart" element={<Cart />} />

                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Profile />} />
                  <Route path="orders" element={<Orders />} />
                  <Route
                    path="admin/restaurants"
                    element={
                      <AdminRoute>
                        <AdminRestaurants />
                      </AdminRoute>
                    }
                  />
                  <Route
                    path="admin/menu"
                    element={
                      <AdminRoute>
                        <Admin />
                      </AdminRoute>
                    }
                  />
                  <Route
                    path="admin/orders"
                    element={
                      <AdminRoute>
                        <AdminOrders />
                      </AdminRoute>
                    }
                  />
                </Route>

                {/* Link-yadii hore way sii shaqeynayaan */}
                <Route path="/orders" element={<Navigate to="/profile/orders" replace />} />
                <Route path="/admin" element={<Navigate to="/profile/admin/menu" replace />} />
                <Route path="/admin/orders" element={<Navigate to="/profile/admin/orders" replace />} />
                <Route path="/admin/restaurants" element={<Navigate to="/profile/admin/restaurants" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}