import { Card, CardContent, Typography, Box } from '@mui/material'
import React from 'react'

const BasicDetails = ({ data, des }) => {
  return (
    <Card 
      sx={{
        width: '100%',
        maxWidth: { xs: '100%', md: '90%' },
        mx: 'auto',
        background: 'rgba(30, 41, 59, 0.25)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        borderRadius: '20px',
        overflow: 'hidden',
        position: 'relative',
        '&:hover': { 
          borderColor: 'rgba(139, 92, 246, 0.25)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4), 0 0 20px rgba(139, 92, 246, 0.05)'
        },
        transition: 'all 0.3s ease',
        mt: 2
      }}
    >
      {/* Accent glow on top left corner */}
      <Box 
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '6px',
          height: '100%',
          background: 'linear-gradient(to bottom, #06b6d4, #8b5cf6)'
        }}
      />

      <CardContent sx={{ p: 4, pl: 5 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center', mb: 2 }}>
          <Typography 
            variant='h4' 
            sx={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontWeight: 800, 
              color: '#ffffff',
              letterSpacing: '-0.02em',
              fontSize: { xs: '1.8rem', sm: '2.5rem' }
            }}
          >
            {data?.name}
          </Typography>
          
          {/* Custom Category Pill */}
          <Box 
            sx={{
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '8px',
              px: 1.5,
              py: 0.5,
              color: '#a78bfa',
              fontSize: '0.78rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            ✨ {data?.category || data?.type || 'Destination'}
          </Box>
        </Box>

        <Typography 
          variant='body1' 
          sx={{ 
            fontFamily: "'Inter', sans-serif", 
            mb: 3, 
            color: '#94a3b8',
            fontSize: '1rem',
            lineHeight: 1.6
          }}
        >
          📍 {data?.display_name}
        </Typography>

        {des && (
          <Box 
            sx={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              borderRadius: '12px',
              p: 2.5,
              mt: 2
            }}
          >
            <Typography 
              variant='body2' 
              sx={{ 
                fontFamily: "'Inter', sans-serif", 
                color: '#e2e8f0',
                lineHeight: 1.7,
                fontSize: '0.92rem'
              }}
            >
              <strong style={{ color: '#06b6d4', marginRight: '6px' }}>Overview:</strong> 
              {des}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default BasicDetails
