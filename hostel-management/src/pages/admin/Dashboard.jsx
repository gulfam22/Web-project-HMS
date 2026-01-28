import React, { useState, useEffect } from 'react';
import { Bed, Users, CreditCard, MessageSquare, ArrowUpRight, TrendingUp } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar.jsx';
import Navbar from '../../components/layout/Navbar.jsx';
import api from '../../services/api';

const StatCard = ({ title, value, icon, color, trend }) => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: `${color}15`, color: color }}>
                {icon}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#10b981', fontSize: '0.75rem', fontWeight: 600 }}>
                <TrendingUp size={14} />
                {trend}
            </div>
        </div>
        <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>{title}</p>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.25rem' }}>{value}</h3>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [statsData, setStatsData] = useState({
        totalStudents: 0,
        occupiedRooms: 0,
        totalRooms: 0,
        totalAdmins: 0,
        vacantRooms: 0
    });
    const [notices, setNotices] = useState([]);
    const [newNotice, setNewNotice] = useState({ title: '', message: '', audience: 'all' });

    useEffect(() => {
        fetchStats();
        fetchNotices();

        // Real-time updates every 5 seconds
        const interval = setInterval(() => {
            fetchStats();
            fetchNotices();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const data = await api.get('/api/admin/dashboard');
            setStatsData(data);
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
        }
    };

    const fetchNotices = async () => {
        try {
            const data = await api.get('/api/notices');
            setNotices(data);
        } catch (error) {
            console.error('Error fetching notices:', error);
        }
    };

    const handlePostNotice = async (e) => {
        e.preventDefault();
        try {
            await api.post('/api/notices', newNotice);
            setNewNotice({ title: '', message: '', audience: 'all' });
            fetchNotices();
            alert('Notice posted successfully');
        } catch (error) {
            alert('Error posting notice');
        }
    };

    const stats = [
        { title: 'Total Residents', value: statsData.totalStudents, icon: <Users size={24} />, color: '#2563eb', trend: 'Live' },
        { title: 'Occupancy', value: `${statsData.occupiedRooms}/${statsData.totalRooms}`, icon: <Bed size={24} />, color: '#7c3aed', trend: `${statsData.vacantRooms} Vacant` },
        { title: 'Pending Dues', value: 'Check Fees', icon: <CreditCard size={24} />, color: '#ea580c', trend: 'Action' },
        { title: 'Admins', value: statsData.totalAdmins, icon: <MessageSquare size={24} />, color: '#ef4444', trend: 'Active' },
    ];

    return (
        <div style={{ display: 'flex' }}>
            <AdminSidebar />
            <div style={{ flex: 1 }}>
                <Navbar />
                <main className="main-layout fade-in">
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 800 }}>Welcome back, Admin!</h1>
                        <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Here's what's happening with your hostel today.</p>
                    </div>

                    <div className="grid grid-cols-4" style={{ marginBottom: '2.5rem' }}>
                        {stats.map((stat, idx) => (
                            <StatCard key={idx} {...stat} />
                        ))}
                    </div>

                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontWeight: 700 }}>Notice Board</h3>
                        </div>
                        <form onSubmit={handlePostNotice} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                            <input
                                type="text"
                                placeholder="Notice Title"
                                value={newNotice.title}
                                onChange={e => setNewNotice({ ...newNotice, title: e.target.value })}
                                required
                                style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px', flex: 1, minWidth: '200px' }}
                            />
                            <input
                                type="text"
                                placeholder="Message Content"
                                value={newNotice.message}
                                onChange={e => setNewNotice({ ...newNotice, message: e.target.value })}
                                required
                                style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px', flex: 2, minWidth: '300px' }}
                            />
                            <select
                                value={newNotice.audience}
                                onChange={e => setNewNotice({ ...newNotice, audience: e.target.value })}
                                style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px' }}
                            >
                                <option value="all">Audience: All</option>
                                <option value="students">Students</option>
                                <option value="staff">Staff</option>
                            </select>
                            <button
                                type="submit"
                                style={{ padding: '0.75rem 1.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}
                            >
                                Post Notice
                            </button>
                        </form>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {notices.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No notices posted yet.</p> : notices.map(n => (
                                <div key={n._id} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--bg-main)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                        <strong style={{ fontSize: '1.1rem' }}>{n.title}</strong>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(n.date).toLocaleDateString()} • To: {n.audience.toUpperCase()}</span>
                                    </div>
                                    <p style={{ color: '#4b5563' }}>{n.message}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
