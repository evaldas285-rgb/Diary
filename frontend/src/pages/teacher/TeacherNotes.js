import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import api from '../../api';

const TeacherNotes = () => {
  const [students, setStudents] = useState([]);
  const [notes, setNotes] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ student: '', note_type: 'praise', text: '' });

  useEffect(() => {
    const loadInitial = async () => {
      const studentsResponse = await api.get('teacher/students/');
      setStudents(studentsResponse.data);
      const notesResponse = await api.get('teacher/notes/');
      setNotes(notesResponse.data);
    };
    loadInitial();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, student: Number(form.student) };
      await api.post('teacher/notes/', payload);
      setMessage('Įrašas išsaugotas.');
      setForm({ student: '', note_type: 'praise', text: '' });
      const notesResponse = await api.get('teacher/notes/');
      setNotes(notesResponse.data);
    } catch (error) {
      setMessage('Nepavyko išsaugoti įrašo.');
    }
  };

  if (!notes) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Pagyrimai ir pastabos
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Naujas įrašas
            </Typography>
            {message && (
              <Alert severity={message.includes('išsaugotas') ? 'success' : 'error'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField
              select
              label="Mokinys"
              name="student"
              value={form.student}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {students.map((student) => (
                <MenuItem key={student.id} value={student.id}>
                  {student.first_name} {student.last_name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Tipas"
              name="note_type"
              value={form.note_type}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="praise">Pagyrimas</MenuItem>
              <MenuItem value="warning">Pastaba</MenuItem>
            </TextField>
            <TextField
              label="Tekstas"
              name="text"
              value={form.text}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              minRows={3}
              required
            />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Įrašų istorija
            </Typography>
            {notes.map((note) => (
              <Box key={note.id} sx={{ borderBottom: '1px solid #e2e8f0', py: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {note.student.first_name} {note.student.last_name} • {note.note_type === 'praise' ? 'Pagyrimas' : 'Pastaba'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {new Date(note.created_at).toLocaleDateString('lt-LT')}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {note.text}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherNotes;
