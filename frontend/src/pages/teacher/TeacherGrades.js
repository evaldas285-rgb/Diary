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

const TeacherGrades = () => {
  const [lessons, setLessons] = useState([]);
  const [students, setStudents] = useState([]);
  const [grades, setGrades] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ lesson: '', student: '', value: '', comment: '' });

  useEffect(() => {
    const loadInitial = async () => {
      const lessonsResponse = await api.get('teacher/lessons/');
      setLessons(lessonsResponse.data);
      const gradesResponse = await api.get('teacher/grades/');
      setGrades(gradesResponse.data);
      const studentsResponse = await api.get('teacher/students/');
      setStudents(studentsResponse.data);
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
      const payload = { ...form, lesson: Number(form.lesson), student: Number(form.student), value: Number(form.value) };
      await api.post('teacher/grades/', payload);
      setMessage('Pažymys išsaugotas.');
      setForm({ lesson: '', student: '', value: '', comment: '' });
      const gradesResponse = await api.get('teacher/grades/');
      setGrades(gradesResponse.data);
    } catch (error) {
      setMessage('Nepavyko išsaugoti pažymio.');
    }
  };

  if (!grades) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Pažymių suvedimas
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Naujas pažymys
            </Typography>
            {message && (
              <Alert severity={message.includes('išsaugotas') ? 'success' : 'error'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField
              select
              label="Pamoka"
              name="lesson"
              value={form.lesson}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {lessons.map((lesson) => (
                <MenuItem key={lesson.id} value={lesson.id}>
                  {lesson.subject} • {lesson.date}
                </MenuItem>
              ))}
            </TextField>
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
              label="Pažymys"
              name="value"
              type="number"
              inputProps={{ step: 0.1, min: 1, max: 10 }}
              value={form.value}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Komentaras"
              name="comment"
              value={form.comment}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              minRows={2}
            />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Įvesti pažymiai
            </Typography>
            {grades.map((grade) => (
              <Box key={grade.id} sx={{ borderBottom: '1px solid #e2e8f0', py: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {grade.student.first_name} {grade.student.last_name} • {Number(grade.value).toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {grade.lesson.subject} • {new Date(grade.created_at).toLocaleDateString('lt-LT')}
                </Typography>
                {grade.comment && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {grade.comment}
                  </Typography>
                )}
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherGrades;
