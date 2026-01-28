import React, { useState, useEffect } from 'react';
import { Edit2, Users } from 'lucide-react';
import AdminSidebar from '../../components/layout/AdminSidebar.jsx';
import Navbar from '../../components/layout/Navbar.jsx';
import api from '../../services/api';

const StudentManagement = () => {
    const [students, setStudents] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        batch: '',
        department: '',
        phone: '',
        roomId: ''
    });

    useEffect(() => {
        fetchStudents();
        fetchRooms();
        
        // Auto-refresh student list every 10 seconds
        const interval = setInterval(fetchStudents, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await api.get('/api/admin/students');
            setStudents(response);
        } catch (err) {
            console.error('Error fetching students:', err);
            alert('Failed to fetch students');
        } finally {
            setLoading(false);
        }
    };

    const fetchRooms = async () => {
        try {
            const response = await api.get('/api/rooms');
            setRooms(response);
        } catch (err) {
            console.error('Error fetching rooms:', err);
        }
    };

    const handleEdit = (student) => {
        setFormData({
            batch: student.batch,
            department: student.department,
            phone: student.phone,
            roomId: student.roomId || ''
        });
        setEditingId(student._id);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/api/admin/students/${editingId}`, {
                batch: formData.batch,
                department: formData.department,
                phone: formData.phone
            });

            if (formData.roomId) {
                await api.post(`/api/admin/students/${editingId}/assign-room`, {
                    roomId: formData.roomId
                });
            }

            alert('Student updated successfully');
            setEditingId(null);
            fetchStudents();
        } catch (err) {
            console.error('Error updating student:', err);
            alert('Failed to update student');
        }
    };

    const handleDelete = async (studentId) => {
        if (window.confirm('Are you sure you want to delete this student? This will also remove their login account.')) {
            try {
                await api.delete(`/api/admin/students/${studentId}`);
                alert('Student deleted successfully');
                fetchStudents();
            } catch (err) {
                console.error('Error deleting student:', err);
                alert('Failed to delete student');
            }
        }
    };

    return (
        <div style={{ display: 'flex' }}>
            <AdminSidebar />
            <div style={{ flex: 1 }}>
                <Navbar />
                <main className="main-layout fade-in">
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={32} />
                            Resident Directory
                        </h1>
                        <p style={{ color: 'var(--text-muted)' }}>View and manage all students in the hostel</p>
                    </div>

                    {editingId && (
                        <div className="card" style={{ marginBottom: '2rem', padding: '2rem' }}>
                            <h2 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>Edit Student</h2>
                            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <input
                                    type="text"
                                    placeholder="Batch"
                                    value={formData.batch}
                                    onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                                    style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px' }}
                                />
                                <input
                                    type="text"
                                    placeholder="Department"
                                    value={formData.department}
                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                    style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px' }}
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px' }}
                                />
                                <select
                                    value={formData.roomId}
                                    onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                                    style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px' }}
                                >
                                    <option value="">Assign Room</option>
                                    {rooms.map((room) => (
                                        <option key={room._id} value={room._id}>
                                            Room {room.roomNumber} (Cap: {room.capacity})
                                        </option>
                                    ))}
                                </select>
                                <button type="submit" style={{ gridColumn: '1 / -1', padding: '0.75rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
                                    Update Student
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                    style={{ gridColumn: '1 / -1', padding: '0.75rem', background: '#6b7280', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                                >
                                    Cancel
                                </button>
                            </form>
                        </div>
                    )}

                    {loading ? (
                        <p>Loading students...</p>
                    ) : (
                        <div className="card" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                        <th style={{ textAlign: 'left', padding: '1rem', fontWeight: 600 }}>Name</th>
                                        <th style={{ textAlign: 'left', padding: '1rem', fontWeight: 600 }}>Email</th>
                                        <th style={{ textAlign: 'left', padding: '1rem', fontWeight: 600 }}>Batch</th>
                                        <th style={{ textAlign: 'left', padding: '1rem', fontWeight: 600 }}>Department</th>
                                        <th style={{ textAlign: 'left', padding: '1rem', fontWeight: 600 }}>Phone</th>
                                        <th style={{ textAlign: 'left', padding: '1rem', fontWeight: 600 }}>Room</th>
                                        <th style={{ textAlign: 'center', padding: '1rem', fontWeight: 600 }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((student) => (
                                        <tr key={student._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '1rem' }}><strong>{student.name}</strong></td>
                                            <td style={{ padding: '1rem' }}>{student.email}</td>
                                            <td style={{ padding: '1rem' }}>{student.batch}</td>
                                            <td style={{ padding: '1rem' }}>{student.department}</td>
                                            <td style={{ padding: '1rem' }}>{student.phone}</td>
                                            <td style={{ padding: '1rem' }}>{student.room ? student.room.roomNumber : 'Unassigned'}</td>
                                            <td style={{ padding: '1rem', textAlign: 'center' }}>
                                                <button
                                                    onClick={() => handleEdit(student)}
                                                    style={{ padding: '0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', margin: '0 auto', marginRight: '0.5rem' }}
                                                >
                                                    <Edit2 size={16} /> Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(student._id)}
                                                    style={{ padding: '0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginLeft: '0.5rem' }}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {students.length === 0 && <p style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No students found</p>}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default StudentManagement;
