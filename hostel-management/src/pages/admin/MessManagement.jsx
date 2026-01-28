import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Button, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, Grid, Alert
} from '@mui/material';
import api from '../../services/api';

const MessManagement = () => {
    const [menu, setMenu] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState(null);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        try {
            const data = await api.get('/api/mess');
            setMenu(Array.isArray(data) ? data : []);
            setError(null);
        } catch (error) {
            console.error('Error fetching menu:', error);
            setError('Failed to load menu');
        }
    };

    const handleOpen = (item = null) => {
        if (item) {
            setCurrentItem({ ...item });
        } else {
            setCurrentItem({
                day: 'Monday',
                breakfast: '',
                lunch: '',
                snacks: '',
                dinner: ''
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentItem(null);
        setError(null);
    };

    const handleSubmit = async () => {
        try {
            if (!currentItem.day || !currentItem.breakfast || !currentItem.lunch || !currentItem.dinner) {
                setError('Please fill all required fields');
                return;
            }

            if (currentItem._id) {
                await api.put(`/api/mess/${currentItem._id}`, currentItem);
                setSuccess('Menu updated successfully');
            } else {
                await api.post('/api/mess', currentItem);
                setSuccess('Menu added successfully');
            }

            fetchMenu();
            handleClose();
            setTimeout(() => setSuccess(null), 3000);
        } catch (error) {
            console.error(error);
            setError(error.response?.data?.message || 'Error saving menu');
        }
    };

    const handleEdit = (item) => {
        handleOpen(item);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this menu?')) {
            try {
                await api.delete(`/api/mess/${id}`);
                setSuccess('Menu deleted successfully');
                fetchMenu();
                setTimeout(() => setSuccess(null), 3000);
            } catch (error) {
                setError('Error deleting menu');
            }
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Mess Menu</Typography>
                <Button variant="contained" onClick={() => handleOpen()}>Add New Menu</Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell><strong>Day</strong></TableCell>
                            <TableCell><strong>Breakfast</strong></TableCell>
                            <TableCell><strong>Lunch</strong></TableCell>
                            <TableCell><strong>Snacks</strong></TableCell>
                            <TableCell><strong>Dinner</strong></TableCell>
                            <TableCell align="center"><strong>Actions</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {menu.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">No menus added yet</TableCell>
                            </TableRow>
                        ) : (
                            menu.map((item) => (
                                <TableRow key={item._id}>
                                    <TableCell>{item.day}</TableCell>
                                    <TableCell>{item.breakfast}</TableCell>
                                    <TableCell>{item.lunch}</TableCell>
                                    <TableCell>{item.snacks || '-'}</TableCell>
                                    <TableCell>{item.dinner}</TableCell>
                                    <TableCell align="center">
                                        <Button size="small" color="primary" onClick={() => handleEdit(item)}>Edit</Button>
                                        <Button size="small" color="error" onClick={() => handleDelete(item._id)}>Delete</Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{currentItem?._id ? 'Update Menu' : 'Add New Menu'}</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                select
                                fullWidth
                                label="Day"
                                value={currentItem?.day || 'Monday'}
                                onChange={(e) => setCurrentItem({ ...currentItem, day: e.target.value })}
                                SelectProps={{
                                    native: true,
                                }}
                            >
                                {days.map(day => (
                                    <option key={day} value={day}>{day}</option>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Breakfast"
                                multiline
                                rows={2}
                                value={currentItem?.breakfast || ''}
                                onChange={(e) => setCurrentItem({ ...currentItem, breakfast: e.target.value })}
                                placeholder="E.g., Bread, Butter, Tea"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Lunch"
                                multiline
                                rows={2}
                                value={currentItem?.lunch || ''}
                                onChange={(e) => setCurrentItem({ ...currentItem, lunch: e.target.value })}
                                placeholder="E.g., Rice, Dal, Sabzi"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Snacks"
                                multiline
                                rows={2}
                                value={currentItem?.snacks || ''}
                                onChange={(e) => setCurrentItem({ ...currentItem, snacks: e.target.value })}
                                placeholder="E.g., Biscuits, Juice (Optional)"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Dinner"
                                multiline
                                rows={2}
                                value={currentItem?.dinner || ''}
                                onChange={(e) => setCurrentItem({ ...currentItem, dinner: e.target.value })}
                                placeholder="E.g., Roti, Curry, Salad"
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default MessManagement;
