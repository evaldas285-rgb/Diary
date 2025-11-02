import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import api from '../../api';

const StudentSchedule = () => {
  const [lessons, setLessons] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/timetable/');
      setLessons(response.data);
    };
    load();
  }, []);

  if (!lessons) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Tvarkaraštis
      </Typography>
      <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Diena</TableCell>
              <TableCell>Laikas</TableCell>
              <TableCell>Dalykas</TableCell>
              <TableCell>Tema</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lessons.map((lesson) => (
              <TableRow key={lesson.id}>
                <TableCell>{new Date(lesson.date).toLocaleDateString('lt-LT', { weekday: 'long' })}</TableCell>
                <TableCell>
                  {lesson.start_time} – {lesson.end_time}
                </TableCell>
                <TableCell>{lesson.subject}</TableCell>
                <TableCell>{lesson.topic}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default StudentSchedule;
