import React, { useEffect, useMemo, useState } from 'react';
import { Box, CircularProgress, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import api from '../../api';

const StudentGrades = () => {
  const [grades, setGrades] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/grades/');
      setGrades(response.data);
    };
    load();
  }, []);

  const averages = useMemo(() => {
    if (!grades) return {};
    const sums = {};
    grades.forEach((grade) => {
      const subject = grade.lesson.subject;
      sums[subject] = sums[subject] || { total: 0, count: 0 };
      sums[subject].total += Number(grade.value);
      sums[subject].count += 1;
    });
    return Object.fromEntries(
      Object.entries(sums).map(([subject, { total, count }]) => [subject, (total / count).toFixed(2)])
    );
  }, [grades]);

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
        Pažymiai
      </Typography>
      <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Dalykas</TableCell>
              <TableCell>Data</TableCell>
              <TableCell>Pažymys</TableCell>
              <TableCell>Komentaras</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {grades.map((grade) => (
              <TableRow key={grade.id}>
                <TableCell>{grade.lesson.subject}</TableCell>
                <TableCell>{new Date(grade.created_at).toLocaleDateString('lt-LT')}</TableCell>
                <TableCell>{Number(grade.value).toFixed(2)}</TableCell>
                <TableCell>{grade.comment}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
      <Box mt={3}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Vidurkiai
        </Typography>
        {Object.keys(averages).map((subject) => (
          <Typography key={subject} variant="body1">
            {subject}: {averages[subject]}
          </Typography>
        ))}
        {!Object.keys(averages).length && (
          <Typography variant="body2" color="text.secondary">
            Pažymių kol kas nėra.
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default StudentGrades;
