import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import React from 'react'

const Footer = () => {
  return (
    <Box 
      sx={{
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: '#070b13', 
        height: '60px', 
        width: '100%',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        mt: 8
      }}
    >
      <Typography 
        sx={{
          fontSize: '0.8rem', 
          color: '#64748b', 
          fontFamily: "'Inter', sans-serif",
          letterSpacing: '0.05em'
        }}
      >
        © 2026 <span style={{ color: '#ffffff', fontWeight: 600 }}>GeoGenius</span>. All rights reserved. Made for explorers.
      </Typography>
    </Box>
  )
}

export default Footer
