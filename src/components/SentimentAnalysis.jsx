import { Box, Typography, Card, CardContent } from '@mui/material'
import { PieChart } from '@mui/x-charts/PieChart';
import React from 'react'

const SentimentAnalysis = ({ data }) => {
  const positive = data?.sentiment_analysis?.positive_count || 0;
  const negative = data?.sentiment_analysis?.negative_count || 0;
  const neutral = data?.sentiment_analysis?.neutral_count || 0;
  const sentiment = data?.sentiment_analysis?.overall_sentiment || 'Neutral';

  // Customized Colors matching our premium color scheme
  const colors = {
    positive: '#10b981', // Emerald
    negative: '#f43f5e', // Rose
    neutral: '#94a3b8'  // Muted Slate
  };

  const chartData = [
    { id: 0, value: positive, label: 'Positive', color: colors.positive },
    { id: 1, value: negative, label: 'Negative', color: colors.negative },
    { id: 2, value: neutral, label: 'Neutral', color: colors.neutral }
  ];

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
            letterSpacing: '-0.02em'
          }}
        >
          🤖 Sentiment Analytics
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'center', justifyContent: 'space-around' }}>
          {/* Statistics Grid */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
            <Box 
              sx={{ 
                p: 2, 
                borderRadius: '12px', 
                background: 'rgba(16, 185, 129, 0.06)', 
                border: '1px solid rgba(16, 185, 129, 0.15)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Typography variant="body2" sx={{ color: '#a7f3d0', fontWeight: 600 }}>😊 Positive Reviews</Typography>
              <Typography variant="h6" sx={{ color: '#10b981', fontWeight: 800 }}>{positive}</Typography>
            </Box>

            <Box 
              sx={{ 
                p: 2, 
                borderRadius: '12px', 
                background: 'rgba(244, 63, 94, 0.06)', 
                border: '1px solid rgba(244, 63, 94, 0.15)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Typography variant="body2" sx={{ color: '#fecdd3', fontWeight: 600 }}>😔 Negative Reviews</Typography>
              <Typography variant="h6" sx={{ color: '#f43f5e', fontWeight: 800 }}>{negative}</Typography>
            </Box>

            <Box 
              sx={{ 
                p: 2, 
                borderRadius: '12px', 
                background: 'rgba(148, 163, 184, 0.06)', 
                border: '1px solid rgba(148, 163, 184, 0.15)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Typography variant="body2" sx={{ color: '#cbd5e1', fontWeight: 600 }}>😑 Neutral Reviews</Typography>
              <Typography variant="h6" sx={{ color: '#94a3b8', fontWeight: 800 }}>{neutral}</Typography>
            </Box>

            {/* Verdict */}
            <Box 
              sx={{ 
                p: 2, 
                borderRadius: '12px', 
                background: 'rgba(255, 255, 255, 0.02)', 
                border: '1px solid rgba(255, 255, 255, 0.04)',
                textAlign: 'center',
                mt: 1
              }}
            >
              <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5, uppercase: true }}>Overall Sentiment</Typography>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 800, 
                  fontFamily: "'Outfit', sans-serif",
                  color: sentiment.toLowerCase().includes('pos') ? '#10b981' : sentiment.toLowerCase().includes('neg') ? '#f43f5e' : '#94a3b8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}
              >
                {sentiment}
              </Typography>
            </Box>
          </Box>

          {/* Styled Dynamic Pie Chart */}
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <PieChart
              skipAnimation={false}
              series={[
                {
                  data: chartData,
                  highlightScope: { fade: 'global', highlight: 'item' },
                  faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },
                  cornerRadius: 8,
                  paddingAngle: 3,
                  innerRadius: 40,
                  cx: 110,
                  cy: 110
                },
              ]}
              width={260}
              height={220}
              slotProps={{
                legend: {
                  direction: 'column',
                  position: { vertical: 'middle', horizontal: 'right' },
                  labelStyle: { fill: '#94a3b8', fontSize: 11, fontFamily: "'Inter', sans-serif" }
                }
              }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default SentimentAnalysis
