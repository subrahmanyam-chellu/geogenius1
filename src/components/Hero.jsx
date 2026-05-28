import { Box, Typography } from '@mui/material'
import React from 'react'
import SearchBox from './SearchBox'

const Hero = () => {
  return (
    <Box 
      sx={{ 
        position: 'relative',
        padding: { xs: '40px 20px', sm: '80px 40px' },
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Dynamic Background Glowing Blobs */}
      <Box 
        sx={{
          position: 'absolute',
          top: '-150px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(6, 182, 212, 0.05) 50%, rgba(0,0,0,0) 100%)',
          filter: 'blur(80px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      
      <Box 
        sx={{ 
          position: 'relative',
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: 3, 
          maxWidth: '750px', 
          margin: '0 auto',
          zIndex: 1
        }}
      >
        {/* Subtle pill badge */}
        <Typography 
          className="fade-in-element"
          sx={{ 
            textTransform: 'uppercase', 
            textAlign: 'center', 
            color: '#06b6d4',
            fontFamily: "'Outfit', sans-serif",
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.2em',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            borderRadius: '9999px',
            px: 2.5,
            py: 0.8,
            background: 'rgba(6, 182, 212, 0.04)',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.1)',
            mb: 1
          }}
        >
          📍 Location Discovery, Reimagined
        </Typography>

        {/* Breathtaking Main Title */}
        <Typography 
          className="fade-in-element"
          sx={{
            fontSize: { xs: '2.5rem', sm: '4.2rem', md: '5rem' }, 
            textAlign: 'center', 
            fontWeight: 800, 
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
            fontFamily: "'Outfit', sans-serif",
            background: 'linear-gradient(to bottom, #ffffff 30%, #e2e8f0 70%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))'
          }}
        >
          Find your next <br />
          <span style={{
            background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #f59e0b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 900
          }}>somewhere.</span>
        </Typography>

        {/* Clear Subtitle */}
        <Typography 
          className="fade-in-element"
          sx={{
            fontSize: { xs: '0.95rem', md: '1.2rem' }, 
            textAlign: 'center', 
            color: '#94a3b8', 
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1.6,
            maxWidth: '640px',
            mb: 2
          }}
        >
          Geogenius helps you discover vibrant cities, historical landmarks, and hidden local gems anywhere on Earth. Get instant, AI-enriched suggestions powered by OpenStreetMap.
        </Typography>
        
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <SearchBox />
        </Box>
      </Box>
    </Box>
  )
}

export default Hero
