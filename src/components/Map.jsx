import { Box, Typography } from '@mui/material'
import React from 'react'

const Map = () => {
  return (
    <Box 
      sx={{
        padding: { xs: '40px 20px', sm: '85px 40px' }, 
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0) 0%, rgba(15, 23, 42, 0.4) 100%)',
        borderTop: '1px solid rgba(255, 255, 255, 0.03)',
        mt: 4
      }}
    >
      <Box 
        sx={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' }, 
          alignItems: 'center', 
          gap: 6
        }}
      >
        {/* Futuristic Map Art/Placeholder */}
        <Box 
          sx={{ 
            flex: 1, 
            width: '100%',
            height: '350px',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'rgba(30, 41, 59, 0.15)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Box 
            sx={{
              position: 'absolute',
              width: '180px',
              height: '180px',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(0,0,0,0) 70%)',
              filter: 'blur(30px)'
            }}
          />
          <Typography 
            variant="h2" 
            sx={{ 
              zIndex: 1, 
              opacity: 0.06, 
              fontFamily: "'Outfit', sans-serif", 
              fontWeight: 900,
              letterSpacing: '0.1em'
            }}
          >
            GEOGENIUS
          </Typography>
          <Box sx={{ position: 'absolute', color: '#06b6d4', fontSize: '4.5rem', opacity: 0.7, filter: 'drop-shadow(0 0 10px #06b6d4)' }}>🌏</Box>
        </Box>

        <Box sx={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography 
            variant='h4'
            sx={{
              fontWeight: 800, 
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Navigate Smarter Using GeoGenius
          </Typography>
          
          <Typography 
            variant='body1' 
            sx={{
              color: '#94a3b8', 
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.7,
              fontSize: '1.02rem'
            }}
          >
            GeoGenius, in collaboration with leading geodata platforms, delivers powerful spatial intelligence built on state-of-the-art indigenous mapping technologies. Together, we enable AI-driven location discovery tailored for modern exploration. 
          </Typography>

          <Typography 
            variant='body2' 
            sx={{
              color: '#64748b', 
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.6,
              borderLeft: '3px solid #8b5cf6',
              pl: 2.5,
              py: 0.5
            }}
          >
            Support for 50M+ verified locations, historical coordinates, landmarks, hotels, local dining, banking centers, and municipal hubs across 230+ countries.
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default Map
