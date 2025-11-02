import React from 'react';
import { Box, Button } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { clearTokens } from '../api';

const Layout = ({ role, onLogout, children }) => {
  const handleLogout = () => {
    clearTokens();
    onLogout();
  };

  return (
    <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} minHeight="100vh" bgcolor="#f4f6fb">
      <Sidebar role={role} />
      <Box flex={1} display="flex" flexDirection="column">
        <Box
          component="header"
          sx={{
            backgroundColor: '#fff',
            borderBottom: '1px solid #e2e8f0',
            px: { xs: 2, md: 4 },
            py: 2,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <Button variant="outlined" color="primary" onClick={handleLogout}>
            Atsijungti
          </Button>
        </Box>
        <Box component="main" sx={{ p: { xs: 2, md: 4 } }}>
          {children || <Outlet />}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
