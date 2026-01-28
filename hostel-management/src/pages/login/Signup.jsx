import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, Mail, Lock, User, GraduationCap, ShieldCheck } from 'lucide-react';
import { authService } from '../../services/authService';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await authService.register(name, email, password, role);
            alert('Account created successfully! Please login.');
            navigate(role === 'admin' ? '/login/admin' : '/login/student');
        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            padding: '1.5rem'
        }}>
            <div className="card fade-in" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'var(--primary)',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        color: 'white'
                    }}>
                        <UserCircle size={32} />
                    </div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Create Account</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Join HostelHub management system</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <button
                            type="button"
                            onClick={() => setRole('student')}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                borderRadius: '12px',
                                border: '2px solid',
                                borderColor: role === 'student' ? 'var(--primary)' : 'var(--border)',
                                background: role === 'student' ? 'rgba(37, 99, 235, 0.05)' : 'transparent',
                                color: role === 'student' ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: 700,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <GraduationCap size={18} /> Student
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('admin')}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                borderRadius: '12px',
                                border: '2px solid',
                                borderColor: role === 'admin' ? 'var(--primary)' : 'var(--border)',
                                background: role === 'admin' ? 'rgba(37, 99, 235, 0.05)' : 'transparent',
                                color: role === 'admin' ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: 700,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <ShieldCheck size={18} /> Admin
                        </button>
                    </div>

                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        icon={<User size={18} />}
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        icon={<Mail size={18} />}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        icon={<Lock size={18} />}
                    />

                    <Button
                        type="submit"
                        disabled={loading}
                        style={{ width: '100%', height: '48px', marginTop: '1rem' }}
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </Button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Already have an account? <a href="/login/student" style={{ color: 'var(--primary)', fontWeight: 600 }}>Login</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
