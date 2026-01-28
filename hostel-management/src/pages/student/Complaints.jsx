import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, TextField, Paper, Grid, Chip } from '@mui/material';
import Navbar from '../../components/layout/Navbar.jsx';
import api from '../../services/api';

const StudentComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [newComplaint, setNewComplaint] = useState({ title: '', description: '' });

    useEffect(() => {
        fetchMyComplaints();
        const interval = setInterval(fetchMyComplaints, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchMyComplaints = async () => {
        try {
            const data = await api.get('/api/students/complaints');
            setComplaints(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/api/students/complaints', newComplaint);
            setNewComplaint({ title: '', description: '' });
            fetchMyComplaints();
            alert('Complaint filed successfully');
        } catch (error) {
            alert('Error filing complaint');
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', pb: 8 }}>
            <Navbar />
            <Box sx={{ p: 3, mt: 4 }}>
                <Typography variant="h4" sx={{ mb: 3 }}>My Complaints</Typography>

            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>File a Complaint</Typography>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Title"
                                value={newComplaint.title}
                                onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Description"
                                value={newComplaint.description}
                                onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Button type="submit" variant="contained">Submit Complaint</Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>

            <Typography variant="h5" sx={{ mb: 2 }}>History</Typography>
            {complaints.map((c) => (
                <Paper key={c._id} sx={{ p: 2, mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="h6">{c.title}</Typography>
                        <Chip
                            label={c.status}
                            color={c.status === 'Resolved' ? 'success' : c.status === 'Rejected' ? 'error' : 'warning'}
                        />
                    </Box>
                    <Typography color="textSecondary" sx={{ mb: 1 }}>{new Date(c.date).toLocaleDateString()}</Typography>
                    <Typography>{c.description}</Typography>
                </Paper>
            ))}
            </Box>
        </Box>
    );
};

export default StudentComplaints;
