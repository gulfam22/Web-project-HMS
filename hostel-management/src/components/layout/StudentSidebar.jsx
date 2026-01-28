import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    UserCircle,
    CreditCard,
    Utensils,
    MessageSquare
} from 'lucide-react';

const StudentSidebar = () => {
    const menuItems = [
        { name: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'My Profile', path: '/student/profile', icon: <UserCircle size={20} /> },
        { name: 'My Fees', path: '/student/fees', icon: <CreditCard size={20} /> },
        { name: 'My Mess', path: '/student/mess', icon: <Utensils size={20} /> },
        { name: 'My Complaints', path: '/student/complaints', icon: <MessageSquare size={20} /> },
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

export default StudentSidebar;
