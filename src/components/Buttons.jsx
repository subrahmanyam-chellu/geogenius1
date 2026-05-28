import React from 'react'
import { Box, Button, Tooltip } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';

const Buttons = () => {
  const navigate = useNavigate();
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        width: '100%', 
        px: { xs: 2, md: 4 }, 
        mt: 3,
        mb: 1
      }}
    >
      <Tooltip title="Go Back" arrow>
        <Button 
          onClick={() => navigate(-1)}
          sx={{
            minWidth: '50px',
            height: '45px',
            borderRadius: '12px',
            background: 'rgba(30, 41, 59, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#f8fafc',
            backdropFilter: 'blur(8px)',
            '&:hover': {
              background: 'rgba(139, 92, 246, 0.25)',
              borderColor: 'rgba(139, 92, 246, 0.5)',
              transform: 'translateX(-4px)'
            },
            transition: 'all 0.3s ease'
          }}
        >
          <ArrowBackIcon />
        </Button>
      </Tooltip>
      
      <Tooltip title="Go to Dashboard" arrow>
        <Button 
          onClick={() => navigate('/')}
          sx={{
            minWidth: '50px',
            height: '45px',
            borderRadius: '12px',
            background: 'rgba(30, 41, 59, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#f8fafc',
            backdropFilter: 'blur(8px)',
            '&:hover': {
              background: 'rgba(6, 182, 212, 0.25)',
              borderColor: 'rgba(6, 182, 212, 0.5)',
              transform: 'translateY(-2px)'
            },
            transition: 'all 0.3s ease'
          }}
        >
          <HomeIcon />
        </Button>
      </Tooltip>
    </Box>
  )
}

export default Buttons
