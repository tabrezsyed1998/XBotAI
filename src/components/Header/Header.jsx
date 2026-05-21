import React, { useContext } from 'react';
import { Box, Typography, IconButton, Toolbar, AppBar, useMediaQuery } from '@mui/material';
import { ThemeContext } from '../../theme/ThemeContext';
import { Link, useOutletContext } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const Header = () => {
  const outletContext = useOutletContext() || {};
  const { handleMobileMenu = () => {} } = outletContext;

  const isMobile = useMediaQuery('(max-width:800px)');
  const { setMode, mode } = useContext(ThemeContext);

  return (
    <Box sx={{ flexGrow: 1, display: 'flex' }}>
      <AppBar
        position="static"
        sx={{                             
          background: 'transparent',
          boxShadow: 'none',
        }}
      >
        <Toolbar variant="dense">
          <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
            {isMobile && (
              <MenuIcon onClick={() => handleMobileMenu(prev => !prev)} />
            )}
          </IconButton>

          <Box                             
            component="div"
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexGrow: 1,
            }}
          >
            <Link to={'/'} style={{ textDecoration: 'none' }}>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  mr: '50%',
                  color: mode === 'light' ? '#000' : '#fff',
                  width: 'max-content',
                }}
              >
                Bot AI
              </Typography>
            </Link>

            <IconButton
              onClick={() =>
                setMode(prev => (prev === 'light' ? 'dark' : 'light'))  // ✅ simplified toggle
              }
            >
              {mode === 'light' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;