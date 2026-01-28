import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { authService } from '../../services/authService';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';

const StudentLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await authService.login(email, password, 'student');
            console.log('Login response:', response);
            console.log('Response structure:', { hasToken: !!response?.token, hasUser: !!response?.user, userRole: response?.user?.role });
            
            if (!response) {
                alert('No response from server');
                return;
            }
            
            // Verify role is correct
            if (response.user?.role !== 'student') {
                alert('Access denied. This portal is for students only.');
                return;
            }
            
            console.log('Calling login context function with:', response);
            login(response); // Update context
            
            console.log('Navigating to dashboard...');
            navigate('/student/dashboard', { replace: true });
            console.log('Navigation called');
        } catch (error) {
            console.error('Login error:', error);
            console.error('Error response:', error.response);
            alert(error.response?.data?.message || error.message || 'Login failed');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f8fafc 0%, #dcfce7 100%)',
            padding: '1.5rem'
        }}>
            <div className="card fade-in" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        background: '#10b981',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        color: 'white'
                    }}>
                        <GraduationCap size={32} />
                    </div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Student Portal</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back! Please login to your portal</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Student Email"
                        type="email"
                        placeholder="student@hostel.com"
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

                    <Button type="submit" style={{ width: '100%', height: '48px', marginTop: '1rem', background: '#10b981', color: 'white' }}>
                        Login to Portal
                    </Button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Are you an administrator? <a href="/login/admin" style={{ color: '#10b981', fontWeight: 600 }}>Login here</a>
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                        Don't have an account? <a href="/signup" style={{ color: '#10b981', fontWeight: 600 }}>Sign up</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StudentLogin;
