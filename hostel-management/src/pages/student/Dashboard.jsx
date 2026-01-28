import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Grid, Card, CardContent, Button,
    CircularProgress, Alert, Chip, Avatar, Container
} from '@mui/material';
import {
    NotificationsActive, RestaurantMenu, Assignment,
    Person, LocalLibrary,
    CheckCircle, CreditCard, School
} from '@mui/icons-material';
import Navbar from '../../components/layout/Navbar.jsx';
import api from '../../services/api';

const StudentDashboard = () => {
    const [notices, setNotices] = useState([]);
    const [todaysMenu, setTodaysMenu] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            // Profile
            const profileData = await api.get('/api/students/profile');
            setProfile(profileData);

            // Notices
            try {
                const noticesData = await api.get('/api/notices');
                setNotices(Array.isArray(noticesData) ? noticesData : []);
            } catch (e) {
                console.log('Notice fetch error:', e);
                setNotices([]);
            }

            // Menu
            try {
                const menuData = await api.get('/api/mess');
                if (Array.isArray(menuData)) {
                    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                    const today = days[new Date().getDay()];
                    const todayMenu = menuData.find(m => m.day === today);
                    setTodaysMenu(todayMenu || null);
                }
            } catch (e) {
                console.log('Mess menu fetch error:', e);
                setTodaysMenu(null);
            }
            // Clear error if success
            if (error) setError(null);

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            // Only set error if profile fails, as that's critical
            if (!profile) setError(error.message || 'Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
        // eslint-disable-next-line
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' }}>
                <CircularProgress size={60} thickness={4} sx={{ color: '#6366f1' }} />
            </Box>
        );
    }

    if (error && !profile) {
        return (
            <Container maxWidth="sm" sx={{ mt: 10 }}>
                <Alert severity="error" variant="filled" sx={{ borderRadius: 2 }}>{error}</Alert>
            </Container>
        );
    }

    if (!profile) return null;

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', pb: 8 }}>
            <Navbar />
            {/* Premium Header Section */}
            <Box sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                p: { xs: 2.5, md: 4 },
                pb: { xs: 10, md: 12 },
                borderRadius: '0 0 2.5rem 2.5rem',
                mb: -8,
                boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)'
            }}>
                <Container maxWidth="lg">
                    <Grid container alignItems="center" spacing={3}>
                        <Grid item>
                            <Avatar sx={{ 
                                width: 90, 
                                height: 90, 
                                bgcolor: 'rgba(255,255,255,0.25)',
                                border: '3px solid rgba(255,255,255,0.4)',
                                fontSize: '2.5rem',
                                fontWeight: 'bold'
                            }}>
                                {profile.name.charAt(0).toUpperCase()}
                            </Avatar>
                        </Grid>
                        <Grid item xs>
                            <Typography variant="h3" fontWeight="800" sx={{ 
                                fontSize: { xs: '1.8rem', md: '2.8rem' },
                                letterSpacing: '-0.5px'
                            }}>
                                Welcome, {profile.name}! 👋
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, mt: 1, flexWrap: 'wrap' }}>
                                <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 500 }}>
                                    {profile.rollNumber}
                                </Typography>
                                <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 500 }}>
                                    • {profile.department || 'N/A'}
                                </Typography>
                                <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 500 }}>
                                    • Batch {profile.batch || 'N/A'}
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item>
                            <Chip
                                icon={<LocalLibrary style={{ color: 'white' }} />}
                                label={profile.roomNumber ? `Room ${profile.roomNumber}` : 'Room Not Assigned'}
                                sx={{ 
                                    bgcolor: 'rgba(255,255,255,0.25)',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    px: 2,
                                    py: 3,
                                    fontSize: '0.95rem',
                                    backdropFilter: 'blur(10px)'
                                }}
                            />
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Container maxWidth="lg">
                <Grid container spacing={3} sx={{ mt: 2 }}>
                    {/* Left Column: Stats, Info & Notices */}
                    <Grid item xs={12} md={8}>
                        {/* Quick Stats Cards */}
                        <Grid container spacing={2.5} sx={{ mb: 3 }}>
                            <Grid item xs={12} sm={6}>
                                <Card sx={{ 
                                    borderRadius: 2.5,
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                                        transform: 'translateY(-4px)'
                                    }
                                }}>
                                    <Box sx={{ 
                                        background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                                        p: 2.5,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <Box sx={{ 
                                            p: 1.5,
                                            borderRadius: 2,
                                            bgcolor: 'rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <RestaurantMenu sx={{ color: 'white', fontSize: '2rem' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: '600', display: 'block', mb: 0.5 }}>MESS PLAN</Typography>
                                            <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
                                                {profile.messPlan || 'None'}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Card sx={{ 
                                    borderRadius: 2.5,
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                                        transform: 'translateY(-4px)'
                                    }
                                }}>
                                    <Box sx={{ 
                                        background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                                        p: 2.5,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <Box sx={{ 
                                            p: 1.5,
                                            borderRadius: 2,
                                            bgcolor: 'rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <CheckCircle sx={{ color: 'white', fontSize: '2rem' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: '600', display: 'block', mb: 0.5 }}>STATUS</Typography>
                                            <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>Active</Typography>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Card sx={{ 
                                    borderRadius: 2.5,
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                                        transform: 'translateY(-4px)'
                                    }
                                }}>
                                    <Box sx={{ 
                                        background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                                        p: 2.5,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <Box sx={{ 
                                            p: 1.5,
                                            borderRadius: 2,
                                            bgcolor: 'rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <School sx={{ color: 'white', fontSize: '2rem' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: '600', display: 'block', mb: 0.5 }}>DEPARTMENT</Typography>
                                            <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
                                                {profile.department || 'N/A'}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Card sx={{ 
                                    borderRadius: 2.5,
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                                        transform: 'translateY(-4px)'
                                    }
                                }}>
                                    <Box sx={{ 
                                        background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                                        p: 2.5,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2
                                    }}>
                                        <Box sx={{ 
                                            p: 1.5,
                                            borderRadius: 2,
                                            bgcolor: 'rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <CreditCard sx={{ color: 'white', fontSize: '2rem' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: '600', display: 'block', mb: 0.5 }}>FEES STATUS</Typography>
                                            <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>Pending</Typography>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                        </Grid>

                        {/* Notice Board */}
                        <Card sx={{ 
                            borderRadius: 2.5,
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                            mb: 3,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                boxShadow: '0 8px 25px rgba(0,0,0,0.12)'
                            }
                        }}>
                            <Box sx={{ 
                                p: 2.5,
                                bgcolor: '#fff',
                                borderBottom: '2px solid #f0f0f0',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.5
                            }}>
                                <Box sx={{ 
                                    p: 1,
                                    borderRadius: 1.5,
                                    bgcolor: '#fef3c7',
                                }}>
                                    <NotificationsActive sx={{ color: '#f59e0b', fontSize: '1.5rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: '700', color: '#1f2937' }}>Notice Board</Typography>
                            </Box>
                            <CardContent sx={{ bgcolor: '#fff', p: 2.5 }}>
                                {notices.length === 0 ? (
                                    <Box sx={{ textAlign: 'center', py: 5, color: 'text.secondary' }}>
                                        <Typography sx={{ fontSize: '2rem', mb: 1 }}>📭</Typography>
                                        <Typography>No new notices at the moment.</Typography>
                                        <Typography variant="caption" sx={{ color: '#9ca3af', display: 'block', mt: 1 }}>
                                            Check back later for important updates
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        {notices.map((notice, index) => (
                                            <Box key={notice._id} sx={{
                                                p: 2.5,
                                                borderRadius: 2,
                                                bgcolor: index === 0 ? '#fffbeb' : '#f9fafb',
                                                border: index === 0 ? '2px solid #fbbf24' : '1px solid #e5e7eb',
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    bgcolor: index === 0 ? '#fef3c7' : '#f3f4f6',
                                                    borderColor: '#fbbf24'
                                                }
                                            }}>
                                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1.5 }}>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: '700', color: '#1f2937', flex: 1 }}>{notice.title}</Typography>
                                                    <Chip
                                                        label={new Date(notice.date || notice.createdAt).toLocaleDateString()}
                                                        size="small"
                                                        sx={{ bgcolor: '#f3f4f6', color: '#6b7280', fontWeight: '500' }}
                                                    />
                                                </Box>
                                                <Typography variant="body2" sx={{ color: '#6b7280', lineHeight: 1.6 }}>{notice.message}</Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                )}
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Right Column: Menu & Profile Info & Actions */}
                    <Grid item xs={12} md={4}>
                        {/* Mess Menu Card */}
                        <Card sx={{ 
                            mb: 3,
                            borderRadius: 2.5,
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                boxShadow: '0 8px 25px rgba(0,0,0,0.12)'
                            }
                        }}>
                            <Box sx={{ 
                                p: 2.5,
                                background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.5
                            }}>
                                <Box sx={{ 
                                    p: 1,
                                    borderRadius: 1.5,
                                    bgcolor: 'rgba(255,255,255,0.2)'
                                }}>
                                    <RestaurantMenu sx={{ fontSize: '1.5rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Today's Menu</Typography>
                            </Box>
                            <CardContent sx={{ p: 2.5 }}>
                                {todaysMenu ? (
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box sx={{ pb: 1.5, borderBottom: '1px solid #e5e7eb' }}>
                                            <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', textTransform: 'uppercase', display: 'block', mb: 0.5 }}>🌅 BREAKFAST</Typography>
                                            <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '500' }}>{todaysMenu.breakfast}</Typography>
                                        </Box>
                                        <Box sx={{ pb: 1.5, borderBottom: '1px solid #e5e7eb' }}>
                                            <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', textTransform: 'uppercase', display: 'block', mb: 0.5 }}>🍽️ LUNCH</Typography>
                                            <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '500' }}>{todaysMenu.lunch}</Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', textTransform: 'uppercase', display: 'block', mb: 0.5 }}>🍲 DINNER</Typography>
                                            <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '500' }}>{todaysMenu.dinner}</Typography>
                                        </Box>
                                    </Box>
                                ) : (
                                    <Box sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                                        <Typography variant="body2">📋 Menu not updated for today.</Typography>
                                        <Typography variant="caption" sx={{ color: '#9ca3af', display: 'block', mt: 1 }}>Please check back later</Typography>
                                    </Box>
                                )}
                            </CardContent>
                        </Card>

                        {/* Student Info Card */}
                        <Card sx={{ 
                            mb: 3,
                            borderRadius: 2.5,
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                boxShadow: '0 8px 25px rgba(0,0,0,0.12)'
                            }
                        }}>
                            <Box sx={{ 
                                p: 2.5,
                                background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.5
                            }}>
                                <Box sx={{ 
                                    p: 1,
                                    borderRadius: 1.5,
                                    bgcolor: 'rgba(255,255,255,0.2)'
                                }}>
                                    <Person sx={{ fontSize: '1.5rem' }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Your Info</Typography>
                            </Box>
                            <CardContent sx={{ p: 2.5 }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', display: 'block', mb: 0.5 }}>ROLL NUMBER</Typography>
                                        <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '600' }}>{profile.rollNumber}</Typography>
                                    </Box>
                                    {profile.phone && (
                                        <Box>
                                            <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', display: 'block', mb: 0.5 }}>📞 PHONE</Typography>
                                            <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '600' }}>{profile.phone}</Typography>
                                        </Box>
                                    )}
                                    {profile.guardianName && (
                                        <Box>
                                            <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', display: 'block', mb: 0.5 }}>GUARDIAN</Typography>
                                            <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '600' }}>{profile.guardianName}</Typography>
                                        </Box>
                                    )}
                                    {profile.batch && (
                                        <Box>
                                            <Typography variant="caption" sx={{ color: '#9ca3af', fontWeight: '700', display: 'block', mb: 0.5 }}>BATCH</Typography>
                                            <Typography variant="body2" sx={{ color: '#1f2937', fontWeight: '600' }}>Batch {profile.batch}</Typography>
                                        </Box>
                                    )}
                                </Box>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card sx={{ 
                            borderRadius: 2.5,
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.06)'
                        }}>
                            <Box sx={{ 
                                p: 2.5,
                                borderBottom: '2px solid #f0f0f0',
                                bgcolor: '#fff'
                            }}>
                                <Typography variant="h6" sx={{ fontWeight: '700', color: '#1f2937' }}>Quick Actions</Typography>
                            </Box>
                            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2.5 }}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<Assignment />}
                                    href="/student/complaints"
                                    sx={{ 
                                        borderRadius: 2,
                                        py: 1.5,
                                        fontWeight: '600',
                                        background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                                        boxShadow: '0 4px 10px rgba(59, 130, 246, 0.2)',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                                            boxShadow: '0 6px 15px rgba(59, 130, 246, 0.3)',
                                            transform: 'translateY(-2px)'
                                        }
                                    }}
                                >
                                    File Complaint
                                </Button>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<Person />}
                                    href="/student/profile"
                                    sx={{ 
                                        borderRadius: 2,
                                        py: 1.5,
                                        fontWeight: '600',
                                        borderColor: '#6366f1',
                                        color: '#6366f1',
                                        backgroundColor: 'transparent',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            backgroundColor: '#eef2ff',
                                            borderColor: '#4f46e5',
                                            color: '#4f46e5'
                                        }
                                    }}
                                >
                                    View Profile
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default StudentDashboard;

