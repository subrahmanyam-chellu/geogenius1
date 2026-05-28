import React, { useEffect, useState } from 'react'
import ButtonAppBar from '../components/ButtonAppBar'
import Hero from '../components/Hero'
import TopEscapes from '../components/TopEscapes'
import Footer from '../components/Footer'
import { Box } from '@mui/material'
import MapView from '../components/MapView'

const Home = () => {
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(pos.coords.latitude);
          setLon(pos.coords.longitude);
        },
        (err) => {
          console.log("Geolocation permission denied or timed out. Defaulting coordinates.", err);
          setLat(17.3850);
          setLon(78.4867);
        }
      );
    } else {
      setLat(17.3850);
      setLon(78.4867);
    }
  }, []);

  return (
    <Box 
      sx={{ 
        width: '100%',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, var(--bg-dark) 0%, var(--bg-dark-accent) 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflowX: 'hidden',
        color: 'var(--text-primary)'
      }}
    >
      <ButtonAppBar />
      
      <Box sx={{ width: '100%', maxWidth: '1200px', flexGrow: 1 }}>
        <Hero />
        <TopEscapes />
        <MapView lat={lat} lon={lon} zoom={lat ? 13 : 5} />
      </Box>
      
      <Box sx={{ width: '100%' }}>
        <Footer />
      </Box>
    </Box>
  )
}

export default Home
