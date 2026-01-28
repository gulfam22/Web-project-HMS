import React from 'react';
import { LogOut, User, Bell, Search } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="glass" style={{
            position: 'fixed',
            top: 0,
            right: 0,
            left: 'var(--sidebar-width)',
            height: 'var(--navbar-height)',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            borderBottom: '1px solid var(--border)'
        }}>
            <div style={{ position: 'relative', width: '300px' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                    type="text"
                    placeholder="Search something..."
                    className="input-field"
                    style={{ paddingLeft: '2.5rem', height: '40px' }}
                />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <button style={{ color: 'var(--text-muted)' }}><Bell size={20} /></button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '1.5rem', borderLeft: '1px solid var(--border)' }}>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.name || 'User'}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.role === 'admin' ? 'Administrator' : 'Student'}</p>
                    </div>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                        <User size={20} style={{ margin: 'auto' }} />
                    </div>
                    <button onClick={logout} style={{ marginLeft: '0.5rem', color: 'var(--text-muted)' }}>
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
