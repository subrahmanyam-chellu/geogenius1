import { Box, Typography, Card, CardContent } from '@mui/material'
import React from 'react';
import interior1 from '../assets/interior1.jpg';
import exterior1 from '../assets/exterior1.jpg';
import general1 from '../assets/general1.jpg';
import interior2 from '../assets/interior2.jpg';
import exterior2 from '../assets/exterior2.jpg';
import general2 from '../assets/general2.jpg';
import interior3 from '../assets/interior3.jpg';
import exterior3 from '../assets/exterior3.jpg';
import general3 from '../assets/general3.jpg';

const Images = ({ placeData }) => {
  // Curated, ultra-premium high-definition travel & dining images from Unsplash as high-fidelity fallbacks
  const fallbacks = {
    interior: [
      // "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
      // "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
      // "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
      interior1, interior2, interior3
    ],
    exterior: [
      // "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
      // "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
      // "https://images.unsplash.com/photo-1472214222541-d510753a8707?auto=format&fit=crop&w=600&q=80"
      exterior1, exterior2, exterior3
    ],
    general: [
      // "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
      // "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      // "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=600&q=80"
      general1, general2, general3
    ]
  };

  const getImages = (type) => {
    // If placeData contains real dynamic images from Gemini API, try to use them first
    // const list = placeData?.images?.[type];
    // if (list && list.length > 0 && list[0].startsWith('http')) {
    //   return list;
    // }
    // Otherwise return gorgeous high-fidelity fallbacks
    return fallbacks[type];
  };

  const interiorImages = getImages('interior');
  const exteriorImages = getImages('exterior');
  const generalImages = getImages('general');

  const ImageSection = ({ title, icon, list }) => (
    <Box sx={{ mb: 4 }}>
      <Typography 
        variant='h6' 
        sx={{ 
          fontFamily: "'Outfit', sans-serif", 
          fontWeight: 700, 
          color: '#ffffff', 
          mb: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <span>{icon}</span> {title}
      </Typography>
      
      <Box 
        sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, 
          gap: 3 
        }}
      >
        {list.map((src, index) => (
          <Box 
            key={`img-${index}`}
            sx={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              height: '220px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              background: 'rgba(255, 255, 255, 0.02)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              cursor: 'pointer',
              '&:hover': {
                borderColor: 'rgba(139, 92, 246, 0.3)',
                boxShadow: '0 12px 30px rgba(139, 92, 246, 0.15)',
                '& img': {
                  transform: 'scale(1.08)'
                }
              },
              transition: 'all 0.3s ease'
            }}
          >
            <img 
              src={src} 
              alt={`${title} view ${index + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );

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
          <span>📸</span> Photo Gallery & Categorization
        </Typography>

        <ImageSection title="Interior Views" icon="🏠" list={interiorImages} />
        <ImageSection title="Exterior Views" icon="🌿" list={exteriorImages} />
        <ImageSection title="General & Landscape" icon="⚡" list={generalImages} />
      </CardContent>
    </Card>
  )
}

export default Images
