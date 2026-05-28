import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ButtonAppBar() {
  const navigate = useNavigate();
  
  // Theme state synced with LocalStorage and DOM classList
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <Box sx={{ width: '100%', mb: '15px', position: 'sticky', top: 0, zIndex: 100 }}>
      <AppBar 
        position="static" 
        sx={{ 
          width: '100%', 
          height: '65px',
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-glass)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.4)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', height: '100%', minHeight: '65px' }}>
          <Box 
            onClick={() => navigate('/')}
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5, 
              cursor: 'pointer',
              userSelect: 'none',
              '&:hover .navbar-globe': {
                filter: 'drop-shadow(0 0 12px #8b5cf6)',
              }
            }}
          >
            {/* Spinning Custom SVG Globe */}
            <svg 
              className="navbar-globe animate-rotate-globe"
              width="36" 
              height="36" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              style={{ 
                transition: 'all 0.5s ease',
                filter: 'drop-shadow(0 0 6px rgba(6, 182, 212, 0.4))'
              }}
            >
              <circle cx="50" cy="50" r="45" stroke="#06b6d4" strokeWidth="6" fill="#0c1122" />
              <path d="M50 5A45 45 0 0 0 5 50h90A45 45 0 0 0 50 5z" fill="rgba(6, 182, 212, 0.1)" />
              <path d="M50 5c-15 0-25 20-25 45s10 45 25 45 25-20 25-45-10-45-25-45z" stroke="#8b5cf6" strokeWidth="4" />
              <path d="M50 5c-5 0-10 20-10 45s5 45 10 45 10-20 10-45-5-45-10-45z" stroke="#06b6d4" strokeWidth="2" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="#8b5cf6" strokeWidth="4" />
              <line x1="15" y1="25" x2="85" y2="25" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
              <line x1="15" y1="75" x2="85" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            </svg>

            {/* Glowing Logo Text */}
            <Typography 
              sx={{
                fontFamily: "'Outfit', sans-serif", 
                fontSize: { xs: '1.4rem', sm: '1.8rem' }, 
                fontWeight: 800, 
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)'
              }}
            >
              Geo<span style={{
                background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 900
              }}>Genius</span>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography 
              variant="body2" 
              sx={{ 
                display: { xs: 'none', sm: 'block' },
                color: 'var(--text-secondary)', 
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem',
                border: '1px solid var(--border-glass)',
                borderRadius: '8px',
                px: 1.5,
                py: 0.5,
                background: 'rgba(255, 255, 255, 0.02)'
              }}
            >
              🗺️ Global Discoverer v2.0
            </Typography>

            {/* Premium Theme Switcher Button */}
            {/* <IconButton
              onClick={toggleTheme}
              sx={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                border: '1px solid var(--border-glass)',
                background: 'rgba(255,255,255,0.02)',
                color: 'var(--text-primary)',
                '&:hover': {
                  background: 'var(--bg-glass-hover)',
                  transform: 'scale(1.05)',
                  boxShadow: '0 0 15px rgba(139, 92, 246, 0.2)'
                },
                transition: 'all 0.3s ease'
              }}
              aria-label="Toggle Light and Dark Mode"
            >
              {theme === 'dark' ? (
                <LightModeIcon sx={{ fontSize: '1.2rem', color: '#f59e0b' }} />
              ) : (
                <DarkModeIcon sx={{ fontSize: '1.2rem', color: '#6366f1' }} />
              )}
            </IconButton> */}
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
