import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Paper, Typography } from '@mui/material';
import api from '../../api';

const labels = {
  present: 'Buvo',
  late: 'Pavėlavo',
  absent: 'Neatvyko',
  excused: 'Pateisinta',
};

const StudentAttendance = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/dashboard/');
      setSummary(response.data.attendance_summary);
    };
    load();
  }, []);

  if (!summary) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Lankomumas
      </Typography>
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        {Object.keys(summary).length ? (
          Object.entries(summary).map(([status, count]) => (
            <Typography key={status} variant="body1" sx={{ mb: 1 }}>
              {labels[status] || status}: {count}
            </Typography>
          ))
        ) : (
          <Typography variant="body2" color="text.secondary">
            Lankomumo duomenų dar nėra.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default StudentAttendance;
