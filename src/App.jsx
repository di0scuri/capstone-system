import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import User from './admin/user'
import Login from './admin/login'
import AdminDashboard from './admin/admindashboard'
import FarmerDashboard from './farmer/farmerdashboard'
import FinanceDashboard from './finance/financedashboard'
import Inventory from './admin/inventory'
import Costing from './admin/costing'
import Planting from './admin/planting'
import Settings from './admin/settings'
import FarmerPlants from './farmer/farmerplants'
import FarmerInventory from './farmer/farmerinventory'
import FarmerCalendar from './farmer/farmercalendar'
import FinanceInventory from './finance/financeinventory'
import FinanceCosting from './finance/financecosting'
import './App.css'
import ProtectedRoute from './auth/ProtectedRoute'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes - no authentication required */}
          <Route path="/" element={<Navigate to="/user-selection" replace />} />
          <Route path="/user-selection" element={<User />} />
          
          {/* Login pages for different user types - public routes */}
          <Route path="/login/admin" element={<Login userType="admin" />} />
          <Route path="/login/farmer" element={<Login userType="farmer" />} />
          <Route path="/login/finance" element={<Login userType="finance" />} />
          
          {/* Protected Dashboard routes - require authentication and specific roles */}
          <Route 
            path="/dashboard/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard userType="admin" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard/farmer" 
            element={
              <ProtectedRoute requiredRole="farmer">
                <FarmerDashboard userType="farmer" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard/finance" 
            element={
              <ProtectedRoute requiredRole="finance">
                <FinanceDashboard userType="finance" />
              </ProtectedRoute>
            } 
          />
          
          {/* Protected Admin routes - only admin users can access */}
          <Route 
            path="/overview/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard userType="admin" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/inventory/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Inventory userType="admin" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/costing/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Costing userType="admin" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/planting/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Planting userType="admin" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings/admin" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Settings userType="admin" />
              </ProtectedRoute>
            } 
          />
          
          {/* Protected Farmer routes - only farmer users can access */}
          <Route 
            path="/farmer/overview" 
            element={
              <ProtectedRoute requiredRole="farmer">
                <FarmerDashboard userType="farmer" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farmer/plants" 
            element={
              <ProtectedRoute requiredRole="farmer">
                <FarmerPlants userType="farmer" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farmer/calendar" 
            element={
              <ProtectedRoute requiredRole="farmer">
                <FarmerCalendar userType="farmer" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farmer/inventory" 
            element={
              <ProtectedRoute requiredRole="farmer">
                <FarmerInventory userType="farmer" />
              </ProtectedRoute>
            } 
          />

          {/* Protected Finance routes - only finance users can access */}
          <Route 
            path="/finance/overview" 
            element={
              <ProtectedRoute requiredRole="finance">
                <FinanceDashboard userType="finance" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/finance/inventory" 
            element={
              <ProtectedRoute requiredRole="finance">
                <FinanceInventory userType="finance" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/finance/costing-pricing" 
            element={
              <ProtectedRoute requiredRole="finance">
                <FinanceCosting userType="finance" />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all route - redirect to user selection */}
          <Route path="*" element={<Navigate to="/user-selection" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App