import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { Box, Typography } from "@mui/material";
import React, { useEffect } from "react";

// Helper component to pan Leaflet map viewport dynamically when coordinates change
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom, { animate: true, duration: 1 });
    }
  }, [center, zoom, map]);
  return null;
}

export default function MapView({ lat, lon, zoom = 13 }) {
  const parsedLat = parseFloat(lat) || 19.076;
  const parsedLon = parseFloat(lon) || 72.8777;

  return (
    <Box 
      sx={{
        width: '100%', 
        height: { xs: '350px', md: '500px' },
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        my: 3
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: { xs: 2, md: 4 } }}>
        <span style={{ fontSize: '1.4rem' }}>🗺️</span>
        <Typography 
          variant="h5" 
          sx={{
            fontWeight: 800, 
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          Interactive Location Map
        </Typography>
      </Box>

      {/* Map Container styled as cyber-dashboard bezel */}
      <Box 
        sx={{ 
          width: '100%', 
          height: '100%',
          px: { xs: 2, md: 4 },
          position: 'relative'
        }}
      >
        <Box 
          sx={{ 
            width: '100%',
            height: '100%',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(139, 92, 246, 0.05)',
            '& .leaflet-container': {
              width: '100%',
              height: '100%',
              background: '#090d16 !important'
            }
          }}
        >
          <MapContainer
            center={[parsedLat, parsedLon]}
            zoom={zoom}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
          >
            <ChangeView center={[parsedLat, parsedLon]} zoom={zoom} />
            
            {/* STUNNING FUTURISTIC DARK MATTER TILE LAYER */}
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              maxZoom={20}
            />
            
            <Marker position={[parsedLat, parsedLon]}>
              <Popup>
                <Box sx={{ p: 0.5, textAlign: 'center' }}>
                  <Typography 
                    variant="subtitle2" 
                    sx={{ 
                      fontWeight: 700, 
                      color: '#06b6d4',
                      fontFamily: "'Outfit', sans-serif" 
                    }}
                  >
                    Target Location Pin
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: '#94a3b8', 
                      display: 'block',
                      fontFamily: "'Inter', sans-serif" 
                    }}
                  >
                    Lat: {parsedLat.toFixed(4)}, Lon: {parsedLon.toFixed(4)}
                  </Typography>
                </Box>
              </Popup>
            </Marker>
          </MapContainer>
        </Box>
      </Box>
    </Box>
  );
}
