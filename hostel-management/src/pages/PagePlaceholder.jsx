import React from 'react';
import AdminSidebar from '../components/layout/AdminSidebar.jsx';
import StudentSidebar from '../components/layout/StudentSidebar.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const PagePlaceholder = ({ title, role }) => {
    return (
        <div style={{ display: 'flex' }}>
            {role === 'admin' ? <AdminSidebar /> : <StudentSidebar />}
            <div style={{ flex: 1 }}>
                <Navbar />
                <main className="main-layout fade-in">
                    <div className="card" style={{ textAlign: 'center', padding: '5rem' }}>
                        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>{title}</h1>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>This page is under construction for your FYP. 🚀</p>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default PagePlaceholder;
