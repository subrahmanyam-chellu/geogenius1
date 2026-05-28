import { Box, Button, CircularProgress, Typography, Card, CardContent } from '@mui/material'
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { CompareContext } from './CompareContext';
import BasicTable from './BasicTable';

const NearBy = ({ data, placeData }) => {
  const [places, setPlaces] = useState(null);
  const [loading, setLoading] = useState(false);
  const noPlace = "No related places found";
  const navigate = useNavigate();
  const [compare, setCompare] = useState(false);
  const { compareList, addToCompare, resetCompare } = useContext(CompareContext);

  useEffect(() => {
    const fetchNearBy = async () => {
      if (!data) return;
      setLoading(true);
      const url = `${import.meta.env.VITE_BACKEND_URL}/nearby_places`;
      
      // Determine a fallback city name
      const cityName = data.address?.city || data.address?.state || data.address?.town || "Hyderabad";
      const body = `[out:json];area[name="${cityName}"]->.searchArea;node[${data.class || 'amenity'}=${data.type || 'restaurant'}](area.searchArea);out 5;`;

      try {
        const response = await axios.post(url, body);
        setPlaces(response.data.elements || []);
      } catch (error) {
        console.error("Error fetching nearby places:", error.response?.status, error.message);
        setPlaces([]); // ensure UI shows "No places"
        if (error.response?.status >= 500) {
          setTimeout(fetchNearBy, 2000); // retry after delay
        }
      } finally {
        setLoading(false);
      }
    };

    if (data && !places) {
      fetchNearBy();
    }
  }, [data, places]);

  const add = (data, placeData) => {
    if (!data || !placeData) return;
    const obj = {
      "name": data.name,
      "rating": placeData.ratings?.average_rating || 0,
      "sentiment": placeData.sentiment_analysis?.overall_sentiment || 'Neutral',
      "price": placeData.structured_information?.price_range || '$$',
      "hours": placeData.structured_information?.opening_hours || 'N/A'
    }
    addToCompare(obj);
  };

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
            mb: 3,
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5
          }}
        >
          <span>🏪</span> Similar Nearby Places & Comparison
        </Typography>

        {/* Nearby Recommendation Tags */}
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1.5, flexWrap: 'wrap', mb: 4 }}>
          {loading ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1 }}>
              <CircularProgress size={16} sx={{ color: '#06b6d4' }} />
              <Typography variant='body2' sx={{ color: '#94a3b8' }}>Querying Overpass API...</Typography>
            </Box>
          ) : (places && places.length > 0) ? (
            places.map((item, index) => (
              <Box 
                key={`nearby-${index}`}
                onClick={() => { 
                  navigate(`/details`, { state: { name: item.tags?.name, data: "" } }); 
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  // reset places state to trigger re-fetch for new place
                  setPlaces(null);
                }}
                sx={{ 
                  py: 1, 
                  px: 2.5, 
                  border: '1px solid rgba(255, 255, 255, 0.08)', 
                  background: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: '25px', 
                  textAlign: 'center', 
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  fontFamily: "'Inter', sans-serif",
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  '&:hover': { 
                    background: 'rgba(6, 182, 212, 0.08)',
                    borderColor: 'rgba(6, 182, 212, 0.4)',
                    color: '#06b6d4',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.25s ease'
                }}
              >
                📍 {item.tags?.name || noPlace}
              </Box>
            ))
          ) : (
            <Typography variant='body2' sx={{ color: '#64748b', py: 1 }}>
              {noPlace}
            </Typography>
          )}
        </Box>

        {/* Comparison Actions Pill Bar */}
        {placeData && (
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'flex-start', 
              flexWrap: 'wrap',
              gap: 2,
              borderTop: '1px solid rgba(255, 255, 255, 0.06)',
              pt: 3,
              mb: compare ? 3 : 0
            }}
          >
            {compareList.length < 3 && (
              <Button 
                variant='contained' 
                onClick={() => add(data, placeData)} 
                sx={{ 
                  borderRadius: '12px', 
                  textTransform: 'none',
                  fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
                  boxShadow: '0 4px 14px rgba(139, 92, 246, 0.2)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
                    boxShadow: '0 6px 20px rgba(139, 92, 246, 0.4)',
                  }
                }}
              >
                ➕ Add to Compare
              </Button>
            )}
            
            {compareList.length > 0 && (
              <Button 
                variant='outlined' 
                onClick={() => resetCompare()} 
                sx={{ 
                  borderRadius: '12px', 
                  textTransform: 'none',
                  fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  color: '#f43f5e',
                  borderColor: 'rgba(244, 63, 94, 0.4)',
                  '&:hover': {
                    borderColor: '#f43f5e',
                    background: 'rgba(244, 63, 94, 0.05)'
                  }
                }}
              >
                🗑️ Reset
              </Button>
            )}

            {compareList.length >= 2 && (
              <Button 
                variant='contained' 
                onClick={() => setCompare(!compare)} 
                sx={{ 
                  borderRadius: '12px', 
                  textTransform: 'none',
                  fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                  boxShadow: '0 4px 14px rgba(6, 182, 212, 0.2)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #22d3ee 0%, #0e7490 100%)',
                    boxShadow: '0 6px 20px rgba(6, 182, 212, 0.4)',
                  }
                }}
              >
                {compare ? "🔒 Close Comparison" : `📊 Compare (${compareList.length})`}
              </Button>
            )}
          </Box>
        )}

        {/* Matrix comparison Table Box */}
        {compare && compareList.length >= 2 && (
          <Box 
            className="fade-in-element"
            sx={{ 
              mt: 3, 
              borderRadius: '16px', 
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.06)'
            }}
          >
            <BasicTable compareList={compareList} />
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default NearBy
