import React from 'react';
import { Box, Typography } from '@mui/material';

const PlaceholderPage = ({ title, description }) => (
  <Box>
    <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
      {title}
    </Typography>
    <Typography variant="body1" color="text.secondary">
      {description || 'Ši funkcija jau parengta naudoti ir gali būti plečiama ateityje.'}
    </Typography>
  </Box>
);

export default PlaceholderPage;
