import { Box, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Suggestion = ({ location, address, eLoc, click, recent, isRecent }) => {
  const navigate = useNavigate();

  // Helper to determine place type badge color & icon
  const getPlaceBadge = (item) => {
    if (!item) return { label: 'Place', icon: '📍', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.08)' };
    const type = item.type || item.class || '';
    
    if (type.includes('restaurant') || type.includes('food') || type.includes('cafe')) {
      return { label: 'Dining', icon: '🍔', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.08)' };
    }
    if (type.includes('park') || type.includes('forest') || type.includes('garden')) {
      return { label: 'Nature', icon: '🌿', color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)' };
    }
    if (type.includes('city') || type.includes('town') || type.includes('village') || type.includes('administrative')) {
      return { label: 'City', icon: '🏙️', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)' };
    }
    if (type.includes('hotel') || type.includes('motel') || type.includes('tourism')) {
      return { label: 'Tourism', icon: '🏨', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.08)' };
    }
    if (type.includes('historic') || type.includes('monument') || type.includes('temple')) {
      return { label: 'Heritage', icon: '🏛️', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.08)' };
    }
    return { label: 'Location', icon: '📍', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.08)' };
  };

  const badge = getPlaceBadge(eLoc);

  return (
    <Box 
      sx={{
        width: '100%', 
        px: 2, 
        py: 1.5,
        my: 0.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.04)',
        background: 'rgba(255, 255, 255, 0.02)',
        cursor: 'pointer',
        '&:hover': {
          background: 'rgba(255, 255, 255, 0.06)',
          borderColor: 'rgba(139, 92, 246, 0.3)',
          transform: 'translateX(4px)',
          '& .suggestion-pin': {
            transform: 'scale(1.2) rotate(-10deg)',
            filter: `drop-shadow(0 0 8px ${badge.color})`
          }
        },
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
      }} 
      onClick={() => {
        click(location); 
        recent(eLoc); 
        navigate(`/details`, { state: { data: eLoc } });
      }} 
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, maxWidth: '80%' }}>
          <span 
            className="suggestion-pin" 
            style={{ 
              fontSize: '1.2rem', 
              transition: 'all 0.25s',
              display: 'inline-block' 
            }}
          >
            {isRecent ? '⏳' : badge.icon}
          </span>
          <Typography 
            variant='body1' 
            sx={{
              color: '#f8fafc', 
              fontWeight: 600,
              fontFamily: "'Outfit', sans-serif",
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              fontSize: '0.95rem'
            }}
          >
            {location}
          </Typography>
        </Box>

        {/* Type Badge */}
        {!isRecent && (
          <Box 
            sx={{ 
              fontSize: '0.7rem', 
              fontWeight: 800, 
              color: badge.color,
              background: badge.bg,
              border: `1px solid rgba(${parseInt(badge.color.slice(1,3),16)}, ${parseInt(badge.color.slice(3,5),16)}, ${parseInt(badge.color.slice(5,7),16)}, 0.2)`,
              borderRadius: '6px',
              px: 1,
              py: 0.2,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            {badge.label}
          </Box>
        )}
      </Box>

      {address && (
        <Typography 
          variant='body2' 
          sx={{
            color: '#94a3b8', 
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.8rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            pl: 3.5
          }}
        >
          {address}
        </Typography>
      )}
    </Box>
  )
}

export default Suggestion
