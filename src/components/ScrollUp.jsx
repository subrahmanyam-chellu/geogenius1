import React, { useEffect, useState } from 'react'
import { Fab, Zoom } from '@mui/material'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

const ScrollUp = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <Zoom in={visible}>
      <Fab
        onClick={scrollToTop}
        size="medium"
        aria-label="scroll back to top"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 99,
          background: 'rgba(139, 92, 246, 0.25)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          color: '#ffffff',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), 0 0 15px 2px rgba(139, 92, 246, 0.2)',
          '&:hover': {
            background: 'rgba(139, 92, 246, 0.55)',
            borderColor: 'rgba(255, 255, 255, 0.25)',
            transform: 'scale(1.1)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.45), 0 0 20px 4px rgba(139, 92, 246, 0.4)',
          },
          transition: 'all 0.3s ease',
        }}
      >
        <ArrowUpwardIcon />
      </Fab>
    </Zoom>
  )
}

export default ScrollUp
