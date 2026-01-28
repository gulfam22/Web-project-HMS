import React, { useState, useEffect } from 'react';
import {
    Box, Button, TextField, Typography, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle,
    DialogContent, DialogActions, Select, MenuItem, FormControl, InputLabel,
    Chip, IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import axios from 'axios';

const RoomManagement = () => {
    const [rooms, setRooms] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentRoom, setCurrentRoom] = useState({
        roomNumber: '',
        capacity: '',
        rentPerMonth: '',
        type: 'Double',
        status: 'Available',
        description: ''
    });
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/rooms');
            setRooms(response.data);
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const handleOpen = (room = null) => {
        if (room) {
            setCurrentRoom(room);
            setIsEdit(true);
        } else {
            setCurrentRoom({
                roomNumber: '',
                capacity: '',
                rentPerMonth: '',
                type: 'Double',
                status: 'Available',
                description: ''
            });
            setIsEdit(false);
        }
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const handleSubmit = async () => {
        try {
            if (isEdit) {
                await axios.patch(`http://localhost:5000/api/rooms/${currentRoom._id}`, currentRoom);
            } else {
                await axios.post('http://localhost:5000/api/rooms', currentRoom);
            }
            fetchRooms();
            handleClose();
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving room');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this room?')) {
            try {
                await axios.delete(`http://localhost:5000/api/rooms/${id}`);
                fetchRooms();
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting room');
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return 'success';
            case 'Occupied': return 'error';
            case 'Maintenance': return 'warning';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Room Management</Typography>
                <Button variant="contained" onClick={() => handleOpen()}>Add New Room</Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Room No</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Capacity</TableCell>
                            <TableCell>Occupants</TableCell>
                            <TableCell>Rent/Month</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rooms.map((room) => (
                            <TableRow key={room._id}>
                                <TableCell>{room.roomNumber}</TableCell>
                                <TableCell>{room.type}</TableCell>
                                <TableCell>{room.capacity}</TableCell>
                                <TableCell>{room.occupants?.length || 0}</TableCell>
                                <TableCell>₹{room.rentPerMonth}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={room.status}
                                        color={getStatusColor(room.status)}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    <IconButton onClick={() => handleOpen(room)} color="primary">
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton onClick={() => handleDelete(room._id)} color="error">
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{isEdit ? 'Edit Room' : 'Add New Room'}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Room Number"
                        fullWidth
                        value={currentRoom.roomNumber}
                        onChange={(e) => setCurrentRoom({ ...currentRoom, roomNumber: e.target.value })}
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel>Type</InputLabel>
                        <Select
                            value={currentRoom.type}
                            label="Type"
                            onChange={(e) => setCurrentRoom({ ...currentRoom, type: e.target.value })}
                        >
                            <MenuItem value="Single">Single</MenuItem>
                            <MenuItem value="Double">Double</MenuItem>
                            <MenuItem value="Triple">Triple</MenuItem>
                        </Select>
                    </FormControl>
                    <TextField
                        margin="dense"
                        label="Capacity"
                        type="number"
                        fullWidth
                        value={currentRoom.capacity}
                        onChange={(e) => setCurrentRoom({ ...currentRoom, capacity: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Rent Per Month"
                        type="number"
                        fullWidth
                        value={currentRoom.rentPerMonth}
                        onChange={(e) => setCurrentRoom({ ...currentRoom, rentPerMonth: e.target.value })}
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={currentRoom.status}
                            label="Status"
                            onChange={(e) => setCurrentRoom({ ...currentRoom, status: e.target.value })}
                        >
                            <MenuItem value="Available">Available</MenuItem>
                            <MenuItem value="Occupied">Occupied</MenuItem>
                            <MenuItem value="Maintenance">Maintenance</MenuItem>
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default RoomManagement;
