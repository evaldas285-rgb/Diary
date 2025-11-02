import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import api from '../../api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    role: 'STUDENT',
    phone: '',
    password: '',
    classroom_id: '',
  });

  const loadUsers = async () => {
    const response = await api.get('admin/users/');
    setUsers(response.data);
  };

  useEffect(() => {
    loadUsers();
    const loadClassrooms = async () => {
      const response = await api.get('admin/classrooms/');
      setClassrooms(response.data);
    };
    loadClassrooms();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, classroom_id: form.classroom_id || null };
      await api.post('admin/users/', payload);
      setMessage('Naudotojas sukurtas.');
      setForm({ username: '', first_name: '', last_name: '', email: '', role: 'STUDENT', phone: '', password: '', classroom_id: '' });
      loadUsers();
    } catch (error) {
      setMessage('Nepavyko sukurti naudotojo.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Vartotojų valdymas
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Naujas naudotojas
            </Typography>
            {message && (
              <Alert severity={message.includes('sukurtas') ? 'success' : 'error'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField label="Vartotojo vardas" name="username" value={form.username} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Vardas" name="first_name" value={form.first_name} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Pavardė" name="last_name" value={form.last_name} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="El. paštas" name="email" value={form.email} onChange={handleChange} fullWidth margin="normal" type="email" />
            <TextField label="Telefonas" name="phone" value={form.phone} onChange={handleChange} fullWidth margin="normal" />
            <TextField label="Slaptažodis" name="password" value={form.password} onChange={handleChange} fullWidth margin="normal" type="password" required />
            <TextField select label="Rolė" name="role" value={form.role} onChange={handleChange} fullWidth margin="normal" required>
              <MenuItem value="ADMIN">Administratorius</MenuItem>
              <MenuItem value="TEACHER">Mokytojas</MenuItem>
              <MenuItem value="STUDENT">Mokinys</MenuItem>
            </TextField>
            {form.role === 'STUDENT' && (
              <TextField
                select
                label="Klasė"
                name="classroom_id"
                value={form.classroom_id}
                onChange={handleChange}
                fullWidth
                margin="normal"
              >
                <MenuItem value="">Nepriskirta</MenuItem>
                {classrooms.map((classroom) => (
                  <MenuItem key={classroom.id} value={classroom.id}>
                    {classroom.grade_level}{classroom.title}
                  </MenuItem>
                ))}
              </TextField>
            )}
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Vartotojas</TableCell>
                  <TableCell>Rolė</TableCell>
                  <TableCell>El. paštas</TableCell>
                  <TableCell>Klasė</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      {user.first_name} {user.last_name}
                    </TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.classroom ? `${user.classroom.grade_level}${user.classroom.title}` : '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminUsers;
