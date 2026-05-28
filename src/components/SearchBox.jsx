import React, { useEffect, useState } from 'react'
import { Box, CircularProgress, Typography, InputBase } from '@mui/material';
import Suggestion from './Suggestion';
import { useNavigate } from 'react-router-dom';

const SearchBox = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recents, setRecents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setRecents(JSON.parse(localStorage.getItem("recents")) || []);

    const handler = setTimeout(async () => {
      if (query.trim().length >= 3) {
        setLoading(true);
        try {
          // Proactive: Query 15 suggestions so that 10 display fully and remaining are scrollable!
          const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auto_complete?place=${encodeURIComponent(query)}&limit=15`);
          if (res.ok) {
            const data = await res.json();
            setSuggestions(data || []);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (loading || suggestions.length > 0) {
      setRecent(false);
    }
  }, [loading, suggestions]);

  const handleClick = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
  };

  const handleRecents = (data) => {
    if (!data || !data.name) return;
    let list = [...recents];
    if (!list.some(item => item.name === data.name)) {
      list.unshift(data);
      // Keep up to 8 recents in local storage to allow scrollable items beyond 5!
      if (list.length > 8) list.pop();
      localStorage.setItem("recents", JSON.stringify(list));
      setRecents(list);
    }
  };

  const clearRecents = (e) => {
    e.stopPropagation();
    localStorage.removeItem("recents");
    setRecents([]);
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        width: '100%', 
        maxWidth: {xs:'375px', md:'520px'}, 
        position: 'relative',
        zIndex: 5
      }} 
    >
      {/* Search Input Glass Container */}
      <Box 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          width: '90%', 
          height: '54px', 
          borderRadius: (suggestions.length > 0 || loading || (recent && recents.length > 0)) ? '20px 20px 0 0' : '30px', 
          px: 3, 
          py: 0.5,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--border-glass)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 2px 4px 0 rgba(255, 255, 255, 0.05)',
          '&:focus-within': { 
            borderColor: '#8b5cf6', 
            boxShadow: '0 0 0 2px rgba(139, 92, 246, 0.25), 0 8px 32px 0 rgba(0, 0, 0, 0.45)'
          }, 
          transition: 'all 0.3s ease'
        }}
      >
        <span style={{ fontSize: '1.2rem', marginRight: '12px', userSelect: 'none' }}>🔍</span>
        <InputBase
          type='text' 
          placeholder='Explore cities, restaurants, historic sights...' 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          onFocus={() => setRecent(true)} 
          onBlur={() => setTimeout(() => setRecent(false), 200)}
          sx={{ 
            color: 'var(--text-primary)',
            flex: 1,
            fontSize: '1rem',
            fontFamily: "'Inter', sans-serif",
            '& input::placeholder': {
              color: 'var(--text-secondary)',
              opacity: 0.8
            }
          }}
        />
        
        {loading && (
          <CircularProgress size={18} sx={{ color: '#8b5cf6', mr: 1 }} />
        )}
        
        <Box 
          sx={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px', 
            height: '32px', 
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': { 
              background: 'rgba(139, 92, 246, 0.2)',
              transform: 'scale(1.05)'
            } 
          }} 
          onClick={() => { 
            if (suggestions.length > 0) {
              handleRecents(suggestions[0]); 
              navigate(`/details`, { state: { data: suggestions[0] } }); 
            }
          }}
        >
          <Typography sx={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>➔</Typography>
        </Box>
      </Box>

      {/* Floating Suggestions & Recents Panel */}
      {((suggestions.length > 0) || (recent && recents.length > 0) || (loading && suggestions.length === 0)) && (
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            overflowY: 'auto', 
            overflowX: 'hidden', 
            alignItems: 'stretch', 
            width: '90%', 
            // 10 items fully shown (10 * 65px + gaps = ~665px) or 5 recents fully shown (5 * 65px + header = ~365px)
            maxHeight: suggestions.length > 0 ? '365px' : '250px', 
            borderRadius: '0 0 20px 20px', 
            p: 1.5, 
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--border-glass)',
            borderTop: 'none',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
            position: 'relative',
            top: 0,
            left: 0,
            right: 0,
            transition: 'all 0.3s ease',
            mb:0,
            /* Custom styling scrollbar */
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-thumb': { background: 'rgba(255,255,255,0.1)', borderRadius: '3px' },
            '&::-webkit-scrollbar-thumb:hover': { background: 'rgba(255,255,255,0.2)' }
          }} 
        >
          {loading && suggestions.length === 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, justifyContent: 'center' }}>
              <CircularProgress size={16} sx={{ color: '#8b5cf6' }} />
              <Typography variant='body2' sx={{ color: 'var(--text-secondary)' }}>Searching OpenStreetMap...</Typography>
            </Box>
          )}

          {suggestions.length > 0 && suggestions.map((item, index) => (
            <Suggestion 
              key={`suggest-${index}`} 
              location={item.name} 
              address={item.display_name} 
              eLoc={item} 
              click={handleClick} 
              recent={handleRecents} 
            />
          ))}

          {recent && recents.length > 0 && suggestions.length === 0 && (
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 1.5, py: 1 }}>
                <Typography variant='caption' sx={{ color: '#8b5cf6', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Recent searches</Typography>
                <Typography 
                  variant='caption' 
                  onClick={clearRecents}
                  sx={{ 
                    color: '#f43f5e', 
                    cursor: 'pointer', 
                    fontWeight: 600,
                    '&:hover': { textDecoration: 'underline' } 
                  }}
                >
                  Clear all
                </Typography>
              </Box>
              {recents.map((item, index) => (
                <Suggestion 
                  key={`recent-${index}`} 
                  location={item.name} 
                  address={item.display_name || item.name} 
                  eLoc={item} 
                  click={handleClick} 
                  recent={handleRecents} 
                  isRecent={true}
                />
              ))}
            </Box>
          )}
        </Box>
      )}
    </Box>
  )
}

export default SearchBox
