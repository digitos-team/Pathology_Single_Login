
import {
    LayoutDashboard, TrendingDown, Microscope, Stethoscope,
    Database, CreditCard, ClipboardList, DollarSign
} from 'lucide-react';

export const NAV_MENU = [
    // Dashboard
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },

    // Lab Management
    { id: 'tests', label: 'Tests', icon: Microscope, path: '/tests' },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope, path: '/doctors' },

    // Patient Management
    { id: 'patients', label: 'Patients', icon: Database, path: '/patients' },
    { id: 'pending-orders', label: 'Pending Test Reports', icon: ClipboardList, path: '/pending-orders' },
    { id: 'reports', label: 'Reports', icon: ClipboardList, path: '/reports' },

    // Billing
    { id: 'billing', label: 'Billing', icon: CreditCard, path: '/billing' },

    // Financial Management
    { id: 'expenses', label: 'Expenses', icon: TrendingDown, path: '/expenses' },
    { id: 'revenue', label: 'Revenue', icon: DollarSign, path: '/revenue' },
];
