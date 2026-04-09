import React from 'react';
import { Box, Paper, List, ListItem, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import { Link, Outlet, useLocation } from 'react-router-dom';
import PetsIcon from '@mui/icons-material/Pets';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PeopleIcon from '@mui/icons-material/People';
import DashboardIcon from '@mui/icons-material/Dashboard';

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin' },
  { text: 'Manage Pets', icon: <PetsIcon />, path: '/admin/pets' },
  { text: 'Manage Products', icon: <ShoppingBasketIcon />, path: '/admin/products' },
  { text: 'Manage Orders', icon: <LocalShippingIcon />, path: '/admin/orders' },
  { text: 'Manage Users', icon: <PeopleIcon />, path: '/admin/users' },
];

const AdminLayout = () => {
  const location = useLocation();

  return (
    <Box sx={{ display: 'flex', gap: 4, mt: 4 }} className="animate-fade-in">
      <Paper className="glass-panel" sx={{ width: 250, flexShrink: 0, p: 2, borderRadius: 4, height: 'fit-content', position: 'sticky', top: 100 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, px: 2 }} className="gradient-text">
          Admin CP
        </Typography>
        <Divider sx={{ mb: 2, borderColor: 'var(--surface-border)' }} />
        <List>
          {menuItems.map((item) => (
            <ListItem 
              button 
              key={item.text} 
              component={Link} 
              to={item.path}
              sx={{ 
                borderRadius: 2, 
                mb: 1,
                bgcolor: location.pathname === item.path ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.1)' }
              }}
            >
              <ListItemIcon sx={{ color: location.pathname === item.path ? 'var(--primary)' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                sx={{ 
                  '& .MuiTypography-root': { 
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    color: location.pathname === item.path ? 'var(--primary)' : 'inherit'
                  } 
                }} 
              />
            </ListItem>
          ))}
        </List>
      </Paper>

      <Box sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
