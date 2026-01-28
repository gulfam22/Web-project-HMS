import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    UserPlus,
    Users,
    Bed,
    CreditCard,
    Utensils,
    MessageSquare,
    Briefcase
} from 'lucide-react';

const AdminSidebar = () => {
    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Admission', path: '/admin/admission', icon: <UserPlus size={20} /> },
        { name: 'Residents', path: '/admin/residents', icon: <Users size={20} /> },
        { name: 'Rooms', path: '/admin/rooms', icon: <Bed size={20} /> },
        { name: 'Fees', path: '/admin/fees', icon: <CreditCard size={20} /> },
        { name: 'Mess', path: '/admin/mess', icon: <Utensils size={20} /> },
        { name: 'Complaints', path: '/admin/complaints', icon: <MessageSquare size={20} /> },
        { name: 'Staff', path: '/admin/staff', icon: <Briefcase size={20} /> },
    ];

    return (
        <aside style={{
            width: 'var(--sidebar-width)',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            background: 'var(--bg-card)',
            borderRight: '1px solid var(--border)',
            padding: '1.5rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 20
        }}>
            <div style={{ padding: '0 1rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px' }}></div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.025em' }}>HOSTEL<span style={{ color: 'var(--primary)' }}>HUB</span></h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default AdminSidebar;
