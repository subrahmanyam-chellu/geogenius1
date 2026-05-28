import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

const StructuredData = ({ data }) => {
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
        '&:hover': { borderColor: 'rgba(139, 92, 246, 0.25)' },
        transition: 'all 0.3s ease',
        my: 2
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Typography 
          variant='h5' 
          sx={{ 
            fontFamily: "'Outfit', sans-serif", 
            fontWeight: 800, 
            color: '#ffffff',
            mb: 3.5,
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5
          }}
        >
          <span>🕐</span> Structured Information
        </Typography>

        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, 
            gap: 3 
          }}
        >
          {/* Opening Hours */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" sx={{ color: '#8b5cf6', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>🕐 Opening Hours</Typography>
            <Typography variant="body1" sx={{ color: '#cbd5e1', fontWeight: 600 }}>{data?.structured_information?.opening_hours || 'N/A'}</Typography>
          </Box>

          {/* Price Range */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" sx={{ color: '#06b6d4', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>💰 Price Range</Typography>
            <Typography variant="body1" sx={{ color: '#cbd5e1', fontWeight: 600 }}>{data?.structured_information?.price_range || 'N/A'}</Typography>
          </Box>

          {/* Contact Details */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, gridColumn: { xs: 'span 1', sm: 'span 2' }, borderTop: '1px solid rgba(255,255,255,0.06)', pt: 2 }}>
            <Typography variant="caption" sx={{ color: '#f59e0b', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.5 }}>📞 Contact Information</Typography>
            
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
              {data?.structured_information?.contact_details?.phone && (
                <Typography variant="body2" sx={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span>☎️</span> {data.structured_information.contact_details.phone}
                </Typography>
              )}
              {data?.structured_information?.contact_details?.email && (
                <Typography variant="body2" sx={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span>📧</span> {data.structured_information.contact_details.email}
                </Typography>
              )}
              {data?.structured_information?.contact_details?.website && (
                <Typography 
                  variant="body2" 
                  component="a" 
                  href={data.structured_information.contact_details.website.startsWith('http') ? data.structured_information.contact_details.website : `https://${data.structured_information.contact_details.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  sx={{ 
                    color: '#06b6d4', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1, 
                    textDecoration: 'none',
                    '&:hover': { textDecoration: 'underline' }
                  }}
                >
                  <span>🌐</span> {data.structured_information.contact_details.website}
                </Typography>
              )}
            </Box>
          </Box>

          {/* Amenities Chips list */}
          {data?.structured_information?.amenities?.length > 0 && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, gridColumn: { xs: 'span 1', sm: 'span 2' }, borderTop: '1px solid rgba(255,255,255,0.06)', pt: 2 }}>
              <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 1 }}>✨ Available Amenities</Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {data.structured_information.amenities.map((item, index) => (
                  <Box 
                    key={`amenity-${index}`}
                    sx={{
                      py: 0.8,
                      px: 1.8,
                      background: 'rgba(16, 185, 129, 0.05)',
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      borderRadius: '8px',
                      color: '#a7f3d0',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      fontFamily: "'Inter', sans-serif"
                    }}
                  >
                    ✦ {item}
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}

export default StructuredData
