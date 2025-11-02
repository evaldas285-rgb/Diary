import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

const DashboardCard = ({ title, description, children }) => (
  <Paper
    elevation={0}
    sx={{
      p: 3,
      borderRadius: 3,
      backgroundColor: '#fff',
      border: '1px solid #e2e8f0',
      minHeight: 180,
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <Typography variant="h6" sx={{ fontWeight: 600 }}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, mb: 2 }}>
        {description}
      </Typography>
    )}
    <Box flex={1}>{children}</Box>
  </Paper>
);

export default DashboardCard;
