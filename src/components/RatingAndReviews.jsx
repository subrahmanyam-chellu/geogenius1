import { Box, Card, CardContent, Typography, Avatar, Rating } from '@mui/material'
import React from 'react'

const RatingAndReviews = ({ data }) => {
  // Helper to generate a consistent color gradient based on reviewer name string
  const getAvatarStyle = (name) => {
    if (!name) return { bg: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)', initial: '?' };
    const code = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hue1 = code % 360;
    const hue2 = (code + 60) % 360;
    return {
      bg: `linear-gradient(135deg, hsl(${hue1}, 75%, 60%) 0%, hsl(${hue2}, 75%, 50%) 100%)`,
      initial: name.charAt(0).toUpperCase()
    };
  };

  const getSentimentPill = (sentiment) => {
    const s = sentiment ? sentiment.toLowerCase() : 'neutral';
    if (s === 'positive') {
      return { text: '😊 Positive', color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.2)' };
    }
    if (s === 'negative') {
      return { text: '😔 Negative', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.08)', border: 'rgba(244, 63, 94, 0.2)' };
    }
    return { text: '😑 Neutral', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.08)', border: 'rgba(148, 163, 184, 0.2)' };
  };

  return (
    <Box 
      sx={{
        width: '100%', 
        maxWidth: { xs: '100%', md: '90%' },
        mx: 'auto',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 3,
        my: 2
      }}
    >
      {/* Metrics & AI Summary Column */}
      <Card 
        sx={{
          flex: 1.2,
          background: 'rgba(30, 41, 59, 0.25)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
          borderRadius: '20px',
          overflow: 'hidden',
          '&:hover': { borderColor: 'rgba(139, 92, 246, 0.25)' },
          transition: 'all 0.3s ease'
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
              letterSpacing: '-0.02em'
            }}
          >
            📊 Rating Metrics
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Typography 
              variant='h3' 
              sx={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontWeight: 900, 
                color: '#ffffff'
              }}
            >
              {data?.ratings?.average_rating?.toFixed(1) || '0.0'}
            </Typography>
            <Box>
              <Rating 
                value={data?.ratings?.average_rating || 0} 
                precision={0.1} 
                readOnly 
                size="large"
              />
              <Typography variant='body2' sx={{ color: '#94a3b8', fontFamily: "'Inter', sans-serif", mt: 0.5 }}>
                Based on {data?.ratings?.total_ratings || 0} verified ratings
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, borderTop: '1px solid rgba(255,255,255,0.06)', pt: 2, mb: 3 }}>
            <Box>
              <Typography variant='h6' sx={{ color: '#ffffff', fontWeight: 700, fontSize: '1.1rem' }}>
                {data?.ratings?.total_reviews || 0}
              </Typography>
              <Typography variant='caption' sx={{ color: '#64748b' }}>Written Reviews</Typography>
            </Box>
          </Box>

          {/* AI Summary Panel */}
          {data?.sentiment_analysis?.summary_of_reviews && (
            <Box 
              sx={{
                background: 'rgba(139, 92, 246, 0.05)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                borderRadius: '16px',
                p: 3,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
                position: 'relative'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Typography sx={{ fontSize: '1.3rem' }}>🤖</Typography>
                <Typography 
                  variant="subtitle2" 
                  sx={{ 
                    fontFamily: "'Outfit', sans-serif", 
                    fontWeight: 800, 
                    color: '#a78bfa',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase'
                  }}
                >
                  AI Review Summary
                </Typography>
              </Box>
              <Typography 
                variant='body2' 
                sx={{ 
                  fontFamily: "'Inter', sans-serif", 
                  color: '#e2e8f0', 
                  lineHeight: 1.6,
                  fontSize: '0.9rem' 
                }}
              >
                {data?.sentiment_analysis?.summary_of_reviews}
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Review Feeds Column */}
      <Card 
        sx={{
          flex: 1.5,
          background: 'rgba(30, 41, 59, 0.25)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
          borderRadius: '20px',
          overflow: 'hidden',
          '&:hover': { borderColor: 'rgba(139, 92, 246, 0.25)' },
          transition: 'all 0.3s ease'
        }}
      >
        <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Typography 
            variant='h5' 
            sx={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontWeight: 800, 
              color: '#ffffff',
              mb: 2.5,
              letterSpacing: '-0.02em'
            }}
          >
            ✒️ Latest User Reviews
          </Typography>

          <Box 
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              maxHeight: '390px',
              overflowY: 'auto',
              pr: 1,
              /* Scrollbar customizations */
              '&::-webkit-scrollbar': { width: '6px' },
              '&::-webkit-scrollbar-thumb': { background: 'rgba(255,255,255,0.08)', borderRadius: '3px' },
              '&::-webkit-scrollbar-thumb:hover': { background: 'rgba(255,255,255,0.16)' }
            }}
          >
            {data?.ratings?.latest_10_reviews?.length > 0 ? (
              data.ratings.latest_10_reviews.map((item, index) => {
                const av = getAvatarStyle(item.reviewer_name);
                const pill = getSentimentPill(item.sentiment);
                return (
                  <Box 
                    key={`review-${index}`}
                    sx={{
                      p: 2.5,
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      borderRadius: '16px',
                      display: 'flex',
                      gap: 2,
                      alignItems: 'flex-start',
                      '&:hover': { 
                        background: 'rgba(255, 255, 255, 0.04)',
                        borderColor: 'rgba(255, 255, 255, 0.08)' 
                      },
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {/* Glowing Avatar */}
                    <Avatar 
                      sx={{ 
                        background: av.bg, 
                        width: '42px', 
                        height: '42px', 
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                      }}
                    >
                      {av.initial}
                    </Avatar>

                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                        <Typography variant='body1' sx={{ fontWeight: 700, color: '#ffffff', fontFamily: "'Outfit', sans-serif" }}>
                          {item.reviewer_name}
                        </Typography>
                        
                        {/* Sentiment Badge pill */}
                        <Box 
                          sx={{ 
                            fontSize: '0.7rem', 
                            fontWeight: 800,
                            px: 1.2,
                            py: 0.3,
                            borderRadius: '6px',
                            color: pill.color,
                            background: pill.bg,
                            border: `1px solid ${pill.border}`
                          }}
                        >
                          {pill.text}
                        </Box>
                      </Box>
                      
                      <Typography variant='body2' sx={{ color: '#cbd5e1', lineHeight: 1.5, fontFamily: "'Inter', sans-serif", fontSize: '0.88rem' }}>
                        {item.review_text}
                      </Typography>
                    </Box>
                  </Box>
                );
              })
            ) : (
              <Typography variant='body2' sx={{ color: '#64748b', textAlign: 'center', p: 3 }}>
                No written reviews available.
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default RatingAndReviews
