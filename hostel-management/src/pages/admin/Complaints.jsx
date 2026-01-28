import React, { useState, useEffect } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Select, MenuItem } from '@mui/material';
import api from '../../services/api';

const AdminComplaints = () => {
    const [complaints, setComplaints] = useState([]);

    useEffect(() => {
        fetchComplaints();
        const interval = setInterval(fetchComplaints, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchComplaints = async () => {
        try {
            const data = await api.get('/api/complaints');
            setComplaints(data);
        } catch (error) {
            console.error('Error fetching complaints:', error);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.patch(`/api/complaints/${id}`, { status: newStatus });
            fetchComplaints();
        } catch (error) {
            alert('Error updating status');
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>Student Complaints</Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Date</TableCell>
                            <TableCell>Student</TableCell>
                            <TableCell>Room</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {complaints.map((c) => (
                            <TableRow key={c._id}>
                                <TableCell>{new Date(c.date).toLocaleDateString()}</TableCell>
                                <TableCell>{c.student?.name}</TableCell>
                                <TableCell>{c.student?.room?.roomNumber || 'N/A'}</TableCell>
                                <TableCell>{c.title}</TableCell>
                                <TableCell>{c.description}</TableCell>
                                <TableCell>
                                    <Select
                                        size="small"
                                        value={c.status}
                                        onChange={(e) => handleStatusChange(c._id, e.target.value)}
                                        sx={{
                                            backgroundColor: c.status === 'Resolved' ? '#dcfce7' : c.status === 'Rejected' ? '#fee2e2' : '#fff7ed',
                                            color: c.status === 'Resolved' ? '#166534' : c.status === 'Rejected' ? '#991b1b' : '#9a3412'
                                        }}
                                    >
                                        <MenuItem value="Pending">Pending</MenuItem>
                                        <MenuItem value="Resolved">Resolved</MenuItem>
                                        <MenuItem value="Rejected">Rejected</MenuItem>
                                    </Select>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default AdminComplaints;
