
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ProtectedRoute from './guards/ProtectedRoute';

// Layout
import Sidebar from '../components/sidebar/Sidebar';
import Login from '../pages/Auth/Login';

// Admin Pages
import Dashboard from '../pages/Admin/Dashboard';
import Expenses from '../pages/Admin/Expenses';
import Tests from '../pages/Admin/Tests';
import Doctors from '../pages/Admin/Doctors';
import Settings from '../pages/Admin/Settings';
import RevenueList from '../pages/Admin/RevenueList';

// Receptionist Pages (now used by admin)
import PatientRegistry from '../pages/Receptionist/PatientRegistry';
import AddPatient from '../pages/Receptionist/AddPatient';
import PatientProfile from '../pages/Receptionist/PatientProfile';
import Billing from '../pages/Receptionist/Billing';
import Reports from '../pages/Receptionist/Reports';
import PendingOrders from '../pages/Receptionist/PendingOrders';

import NotFound from '../components/NotFound';

// Mobile Header
import MobileHeader from '../components/layout/MobileHeader';
import { useState } from 'react';

const MainLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="h-screen flex flex-col md:flex-row text-slate-700 antialiased bg-slate-50 overflow-hidden">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 flex flex-col h-full overflow-hidden">
                <MobileHeader onMenuClick={() => setSidebarOpen(true)} />

                <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-y-auto">
                    <div className="max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

const PageWithLayout = ({ component: Component, ...props }) => {
    return (
        <MainLayout>
            <Component {...props} />
        </MainLayout>
    );
};

const AppRoutes = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <Routes>
            <Route path="/login" element={
                user ? (
                    <Navigate to="/dashboard" replace />
                ) : (
                    <Login />
                )
            } />

            {/* Dashboard */}
            <Route path="/dashboard" element={
                <ProtectedRoute>
                    <PageWithLayout component={Dashboard} />
                </ProtectedRoute>
            } />

            {/* Patient Management */}
            <Route path="/patients" element={
                <ProtectedRoute>
                    <PageWithLayout component={PatientRegistry} />
                </ProtectedRoute>
            } />
            <Route path="/patients/add" element={
                <ProtectedRoute>
                    <PageWithLayout component={AddPatient} />
                </ProtectedRoute>
            } />
            <Route path="/patient/:id" element={
                <ProtectedRoute>
                    <PageWithLayout component={PatientProfile} />
                </ProtectedRoute>
            } />

            {/* Test & Report Management */}
            <Route path="/pending-orders" element={
                <ProtectedRoute>
                    <PageWithLayout component={PendingOrders} />
                </ProtectedRoute>
            } />
            <Route path="/reports" element={
                <ProtectedRoute>
                    <PageWithLayout component={Reports} />
                </ProtectedRoute>
            } />

            {/* Billing */}
            <Route path="/billing" element={
                <ProtectedRoute>
                    <PageWithLayout component={Billing} />
                </ProtectedRoute>
            } />

            {/* Financial Management */}
            <Route path="/expenses" element={
                <ProtectedRoute>
                    <PageWithLayout component={Expenses} />
                </ProtectedRoute>
            } />
            <Route path="/revenue" element={
                <ProtectedRoute>
                    <PageWithLayout component={RevenueList} />
                </ProtectedRoute>
            } />

            {/* Lab Management */}
            <Route path="/tests" element={
                <ProtectedRoute>
                    <PageWithLayout component={Tests} />
                </ProtectedRoute>
            } />
            <Route path="/doctors" element={
                <ProtectedRoute>
                    <PageWithLayout component={Doctors} />
                </ProtectedRoute>
            } />

            {/* Settings */}
            <Route path="/settings" element={
                <ProtectedRoute>
                    <PageWithLayout component={Settings} />
                </ProtectedRoute>
            } />

            {/* Redirect Root */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
