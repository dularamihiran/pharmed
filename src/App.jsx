import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

// Auth Pages
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';

// Main Pages
import Dashboard from './pages/dashboard/Dashboard';
import CompanyList from './pages/companies/CompanyList';
import InventoryList from './pages/inventory/InventoryList';
import PharmacyList from './pages/pharmacies/PharmacyList';
import OrderList from './pages/orders/OrderList';
import NewOrder from './pages/orders/NewOrder';
import ReturnList from './pages/returns/ReturnList';
import Settings from './pages/settings/Settings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <MainLayout>
                  <Dashboard />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/companies"
            element={
              <ProtectedRoute allowedRoles={['admin', 'inventory_manager']}>
                <MainLayout>
                  <CompanyList />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/inventory"
            element={
              <ProtectedRoute allowedRoles={['admin', 'inventory_manager']}>
                <MainLayout>
                  <InventoryList />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/pharmacies"
            element={
              <ProtectedRoute allowedRoles={['admin', 'sales_clerk']}>
                <MainLayout>
                  <PharmacyList />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute allowedRoles={['admin', 'sales_clerk']}>
                <MainLayout>
                  <OrderList />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders/new"
            element={
              <ProtectedRoute allowedRoles={['admin', 'sales_clerk']}>
                <MainLayout>
                  <NewOrder />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/returns"
            element={
              <ProtectedRoute allowedRoles={['admin', 'sales_clerk']}>
                <MainLayout>
                  <ReturnList />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <MainLayout>
                  <Settings />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Unauthorized page */}
          <Route
            path="/unauthorized"
            element={
              <div className="min-h-screen flex items-center justify-center bg-light-bg">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-red-400 mb-4">403</h1>
                  <p className="text-xl text-light-text">Unauthorized Access</p>
                  <a href="/login" className="text-primary-500 hover:text-primary-400 hover:underline mt-4 inline-block">
                    Go to Login
                  </a>
                </div>
              </div>
            }
          />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-light-bg">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-light-text mb-4">404</h1>
                  <p className="text-xl text-light-muted">Page Not Found</p>
                  <a href="/" className="text-primary-500 hover:text-primary-400 hover:underline mt-4 inline-block">
                    Go Home
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
