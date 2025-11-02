import React from 'react';
import { NavLink } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

const menuByRole = {
  ADMIN: [
    { to: '/admin/pagrindinis', label: 'Pagrindinis' },
    { to: '/admin/vartotojai', label: 'Vartotojai' },
    { to: '/admin/klases', label: 'Klasės' },
    { to: '/admin/paskyrimai', label: 'Mokytojų paskyrimai' },
    { to: '/admin/nustatymai', label: 'Nustatymai' },
  ],
  TEACHER: [
    { to: '/mokytojas/pagrindinis', label: 'Dienos vaizdas' },
    { to: '/mokytojas/pamokos', label: 'Pamokos' },
    { to: '/mokytojas/pazymiai', label: 'Pažymiai' },
    { to: '/mokytojas/lankomumas', label: 'Lankomumas' },
    { to: '/mokytojas/namu-darbai', label: 'Namų darbai' },
    { to: '/mokytojas/pastabos', label: 'Pagyrimai ir pastabos' },
    { to: '/mokytojas/atsiskaitymai', label: 'Atsiskaitymai' },
    { to: '/mokytojas/tvarkarastis', label: 'Tvarkaraštis' },
    { to: '/mokytojas/kalendorius', label: 'Kalendorius' },
    { to: '/mokytojas/nustatymai', label: 'Nustatymai' },
    { to: '/mokytojas/archyvas', label: 'Archyvas' },
  ],
  STUDENT: [
    { to: '/mokinys/pagrindinis', label: 'Dienos vaizdas' },
    { to: '/mokinys/pazymiai', label: 'Pažymiai' },
    { to: '/mokinys/tvarkarastis', label: 'Tvarkaraštis' },
    { to: '/mokinys/namu-darbai', label: 'Namų darbai' },
    { to: '/mokinys/lankomumas', label: 'Lankomumas' },
    { to: '/mokinys/pastabos', label: 'Pagyrimai ir pastabos' },
    { to: '/mokinys/atsiskaitymai', label: 'Atsiskaitymai' },
    { to: '/mokinys/trimestrai', label: 'Trimestrai' },
    { to: '/mokinys/egzaminai', label: 'Egzaminai' },
    { to: '/mokinys/tevai', label: 'Tėvų susirinkimai' },
    { to: '/mokinys/kalendorius', label: 'Kalendorius' },
    { to: '/mokinys/nustatymai', label: 'Nustatymai' },
    { to: '/mokinys/archyvas', label: 'Archyvas' },
  ],
};

const Sidebar = ({ role }) => {
  const menu = menuByRole[role] || [];
  return (
    <Box
      component="nav"
      sx={{
        width: { xs: '100%', md: 260 },
        background: 'linear-gradient(180deg, #1d4ed8 0%, #0f172a 100%)',
        color: '#fff',
        minHeight: { md: '100vh' },
        display: 'flex',
        flexDirection: 'column',
        p: 3,
      }}
    >
      <Box display="flex" alignItems="center" mb={4}>
        <img src="/logo.svg" alt="Ateities Lyderių Gimnazija" width={36} height={36} style={{ marginRight: 12 }} />
        <Box>
          <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
            Ateities Lyderių
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Gimnazija
          </Typography>
        </Box>
      </Box>
      <Box sx={{ flex: 1 }}>
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              padding: '12px 16px',
              borderRadius: 12,
              color: '#fff',
              marginBottom: 6,
              background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
              fontWeight: isActive ? 600 : 400,
            })}
          >
            <SchoolIcon sx={{ fontSize: 18, marginRight: 1.5 }} />
            {item.label}
          </NavLink>
        ))}
      </Box>
    </Box>
  );
};

export default Sidebar;
