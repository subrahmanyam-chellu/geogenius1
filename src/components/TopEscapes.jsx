import { Box, Typography } from '@mui/material'
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TopEscapes = () => {
  const navigate = useNavigate();

  // Custom Inline SVGs for all categories with unique HSL themes
  const [topEscapes] = useState([
    {
      name: "Restaurants",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      glow: "rgba(245, 158, 11, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          <path d="M3 12h18" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="12" cy="12" r="9" stroke="url(#amberGrad)" strokeWidth="2" />
          <defs>
            <linearGradient id="amberGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Entertainment halls",
      gradient: "linear-gradient(135deg, #f43f5e 0%, #be123c 100%)",
      glow: "rgba(244, 63, 94, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.5" stroke="url(#roseGrad)" strokeWidth="2" />
          <path d="M7 2v20M17 2v20M2 7h20M2 17h20" strokeWidth="1" strokeOpacity="0.4" />
          <circle cx="12" cy="12" r="3" fill="url(#roseGrad)" />
          <defs>
            <linearGradient id="roseGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Parks",
      gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
      glow: "rgba(16, 185, 129, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L3 9h3v10h12V9h3L12 2z" stroke="url(#emeraldGrad)" strokeWidth="2" />
          <circle cx="12" cy="13" r="3" stroke="url(#emeraldGrad)" strokeWidth="1.5" />
          <path d="M9 21v-3a3 3 0 0 1 6 0v3" />
          <defs>
            <linearGradient id="emeraldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Shopping malls",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0369a1 100%)",
      glow: "rgba(6, 182, 212, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" stroke="url(#cyanGrad)" strokeWidth="2" />
          <path d="M3 6h18M16 10a4 4 0 0 1-8 0" stroke="url(#cyanGrad)" strokeWidth="1.5" />
          <defs>
            <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Beauty parlours",
      gradient: "linear-gradient(135deg, #ec4899 0%, #a21caf 100%)",
      glow: "rgba(236, 72, 153, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" stroke="url(#pinkGrad)" strokeWidth="2" />
          <path d="M12 8V2M9 5h6" />
          <circle cx="12" cy="15" r="2" fill="url(#pinkGrad)" />
          <defs>
            <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#a21caf" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Bank",
      gradient: "linear-gradient(135deg, #64748b 0%, #334155 100%)",
      glow: "rgba(100, 116, 139, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="18" width="18" height="4" rx="1" stroke="url(#slateGrad)" strokeWidth="2" />
          <line x1="6" y1="7" x2="6" y2="18" stroke="url(#slateGrad)" strokeWidth="2" />
          <line x1="12" y1="7" x2="12" y2="18" stroke="url(#slateGrad)" strokeWidth="2" />
          <line x1="18" y1="7" x2="18" y2="18" stroke="url(#slateGrad)" strokeWidth="2" />
          <path d="M3 7l9-5 9 5" stroke="url(#slateGrad)" strokeWidth="2" />
          <defs>
            <linearGradient id="slateGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Temple",
      gradient: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)",
      glow: "rgba(249, 115, 22, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l8 8H4l8-8zM4 10h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10z" stroke="url(#orangeGrad)" strokeWidth="2" />
          <line x1="12" y1="2" x2="12" y2="6" stroke="#ffffff" strokeWidth="2" />
          <path d="M9 22V14a3 3 0 0 1 6 0v8" />
          <defs>
            <linearGradient id="orangeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Government offices",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      glow: "rgba(59, 130, 246, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="url(#blueGrad)" strokeWidth="2" />
          <path d="M9 9h6M9 13h6M9 17h6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <path d="M4 8h16" stroke="url(#blueGrad)" strokeWidth="1.5" />
          <defs>
            <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: "Education institutes",
      gradient: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)",
      glow: "rgba(99, 102, 241, 0.2)",
      icon: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="url(#indigoGrad)" strokeWidth="2" />
          <path d="M6 12v5c0 2 2.5 3 6 3s6-1 6-3v-5" stroke="url(#indigoGrad)" strokeWidth="1.5" />
          <defs>
            <linearGradient id="indigoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
          </defs>
        </svg>
      )
    }
  ]);

  const handleCategoryClick = (name) => {
    // Navigate to a simulated query using the category
    navigate(`/details`, { 
      state: { 
        name: `${name} in Hyderabad`,
        data: null 
      } 
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box 
      sx={{ 
        padding: { xs: '40px 20px', sm: '70px 40px' }, 
        display: 'flex', 
        flexDirection: 'column', 
        width: '100%',
        background: 'linear-gradient(180deg, rgba(10, 14, 26, 0) 0%, rgba(15, 23, 42, 0.5) 100%)',
        borderTop: '1px solid rgba(255, 255, 255, 0.03)',
        mt: 4
      }}
    >
      <Box sx={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Typography 
          variant='h4' 
          sx={{
            textAlign: 'left', 
            fontWeight: 800, 
            fontFamily: "'Outfit', sans-serif", 
            mb: 1, 
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          Top escapes
        </Typography>
        <Typography 
          variant='body2' 
          sx={{ 
            color: '#64748b', 
            fontFamily: "'Inter', sans-serif",
            mb: 4, 
            maxWidth: '500px' 
          }}
        >
          Click any popular category to view recommended destinations and explore immediate nearby listings.
        </Typography>

        {/* Categories CSS Grid Layout */}
        <Box 
          sx={{ 
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)'
            },
            gap: 3, 
            width: '100%'
          }}
        >
          {topEscapes.map((item, index) => (
            <Box 
              key={`escape-${index}`} 
              onClick={() => handleCategoryClick(item.name)}
              sx={{ 
                p: 3.5, 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2.5,
                background: 'rgba(30, 41, 59, 0.2)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  background: 'rgba(30, 41, 59, 0.45)',
                  borderColor: 'rgba(255, 255, 255, 0.12)',
                  transform: 'translateY(-6px)',
                  boxShadow: `0 15px 30px -10px rgba(0,0,0,0.5), 0 0 20px 0 ${item.glow}`,
                  '& svg': {
                    transform: 'scale(1.15) rotate(-5deg)',
                    filter: `drop-shadow(0 0 15px ${item.glow})`
                  }
                }
              }}
            >
              {/* Animated Custom Icon */}
              <Box 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  width: '90px',
                  height: '90px',
                  borderRadius: '24px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  transition: 'all 0.3s ease',
                  '& svg': {
                    transition: 'all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                  }
                }}
              >
                {item.icon}
              </Box>

              {/* Title Section */}
              <Typography 
                variant="h6"
                sx={{
                  textAlign: 'center',
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: '#f8fafc',
                  letterSpacing: '-0.01em'
                }}
              >
                {item.name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default TopEscapes;
