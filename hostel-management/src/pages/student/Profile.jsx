import React, { useState, useEffect } from 'react';
import { Paper, Typography, Grid, Box, Divider } from '@mui/material';
import Navbar from '../../components/layout/Navbar.jsx';
import api from '../../services/api';

const StudentProfile = () => {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await api.get('/api/students/profile');
                setProfile(data);
            } catch (error) {
                console.error('Error fetching profile:', error);
            }
        };
        fetchProfile();
    }, []);

    if (!profile) return <Typography>Loading Profile...</Typography>;

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', pb: 8 }}>
            <Navbar />
            <Box sx={{ p: 3, maxWidth: 800, mx: 'auto', mt: 4 }}>
            <Paper sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <Box sx={{
                        width: 80, height: 80, borderRadius: '50%',
                        bgcolor: 'primary.main', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2rem', mr: 3
                    }}>
                        {profile.name.charAt(0)}
                    </Box>
                    <Box>
                        <Typography variant="h4">{profile.name}</Typography>
                        <Typography variant="subtitle1" color="textSecondary">Roll No: {profile.rollNumber}</Typography>
                    </Box>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="textSecondary">Email</Typography>
                        <Typography variant="body1">{profile.email}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="textSecondary">Phone</Typography>
                        <Typography variant="body1">{profile.phone}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="textSecondary">Room</Typography>
                        <Typography variant="body1">
                            {profile.room ? `Room ${profile.room.roomNumber} (${profile.room.type})` : 'Not Assigned'}
                        </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="textSecondary">Course</Typography>
                        <Typography variant="body1">{profile.course || profile.department} ({profile.year})</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="textSecondary">Guardian</Typography>
                        <Typography variant="body1">{profile.guardianName} ({profile.guardianPhone})</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="textSecondary">Mess Plan</Typography>
                        <Typography variant="body1">{profile.messPlan || 'None'}</Typography>
                    </Grid>
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" color="textSecondary">Address</Typography>
                        <Typography variant="body1">{profile.address}</Typography>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 4 }} />

                <Typography variant="h6" gutterBottom>Security</Typography>
                <PasswordChangeForm />
            </Paper>
            </Box>
        </Box>
    );
};

const PasswordChangeForm = () => {
    const [passwords, setPasswords] = useState({ newPassword: '', confirmPassword: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            alert("Passwords don't match");
            return;
        }
        try {
            await api.put('/api/auth/profile', { password: passwords.newPassword });
            alert('Password updated successfully');
            setPasswords({ newPassword: '', confirmPassword: '' });
        } catch (error) {
            alert('Error updating password');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <input
                        type="password"
                        placeholder="New Password"
                        value={passwords.newPassword}
                        onChange={e => setPasswords({ ...passwords, newPassword: e.target.value })}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                    />
                </Grid>
                <Grid item xs={12}>
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={passwords.confirmPassword}
                        onChange={e => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                    />
                </Grid>
                <Grid item xs={12}>
                    <button type="submit" style={{ padding: '0.75rem 1.5rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Update Password
                    </button>
                </Grid>
            </Grid>
        </form>
    );
};

export default StudentProfile;
