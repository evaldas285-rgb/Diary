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

const STATUS_OPTIONS = [
  { value: 'present', label: 'Buvo' },
  { value: 'late', label: 'Pavėlavo' },
  { value: 'absent', label: 'Neatvyko' },
  { value: 'excused', label: 'Pateisinta' },
];

const TeacherAttendance = () => {
  const [lessons, setLessons] = useState([]);
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ lesson: '', student: '', status: 'present', comment: '' });

  useEffect(() => {
    const loadInitial = async () => {
      const lessonsResponse = await api.get('teacher/lessons/');
      setLessons(lessonsResponse.data);
      const studentsResponse = await api.get('teacher/students/');
      setStudents(studentsResponse.data);
      const recordsResponse = await api.get('teacher/attendance/');
      setRecords(recordsResponse.data);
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
      const payload = { ...form, lesson: Number(form.lesson), student: Number(form.student) };
      await api.post('teacher/attendance/', payload);
      setMessage('Lankomumas išsaugotas.');
      setForm({ lesson: '', student: '', status: 'present', comment: '' });
      const recordsResponse = await api.get('teacher/attendance/');
      setRecords(recordsResponse.data);
    } catch (error) {
      setMessage('Nepavyko išsaugoti lankomumo.');
    }
  };

  if (!records) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Lankomumo žymėjimas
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
              select
              label="Statusas"
              name="status"
              value={form.status}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {STATUS_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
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
              Išsaugoti įrašą
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Lankomumo įrašai
            </Typography>
            {records.map((record) => {
              const statusOption = STATUS_OPTIONS.find((opt) => opt.value === record.status);
              return (
                <Box key={record.id} sx={{ borderBottom: '1px solid #e2e8f0', py: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {record.student.first_name} {record.student.last_name} • {statusOption ? statusOption.label : record.status}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {record.lesson.subject} • {record.lesson.date}
                  </Typography>
                  {record.comment && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {record.comment}
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherAttendance;
