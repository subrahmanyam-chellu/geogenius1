import React, { useState, useEffect } from 'react';
import ButtonAppBar from '../components/ButtonAppBar';
import Footer from '../components/Footer';
import { Box, Card, CardContent, Skeleton } from '@mui/material';
import { useLocation } from 'react-router-dom';
import BasicDetails from '../components/BasicDetails';
import axios from 'axios';
import RatingAndReviews from '../components/RatingAndReviews';
import SentimentAnalysis from '../components/SentimentAnalysis';
import MapView from '../components/MapView';
import StructuredData from '../components/StructuredData';
import NearBy from '../components/NearBy';
import Images from '../components/Images';
import Buttons from '../components/Buttons';
import ScrollUp from '../components/ScrollUp';

const Details = () => {
  const [placeData, setPlaceData] = useState(null);
  const [name, setName] = useState();
  const [data, setData] = useState();

  const location = useLocation();
  const inData = location.state?.data;
  const inName = location.state?.name;

  useEffect(() => {
    if (inName) {
      setName(inName);
    }
    if (inData || !inData) {
      setData(inData);
    }
  }, [inName, inData]);

  useEffect(() => {
    const getData = async (name) => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/auto_complete`, {
          params: {
            place: name,
            format: "json",
            limit: 1,
            addressdetails: 1,
          }
        });
        setData(response.data[0]);
      } catch (error) {
        console.log(error.message);
      }
    };

    const fetchDetails = async () => {
      try {
        const url = `${import.meta.env.VITE_BACKEND_URL}/place_details?name=${encodeURIComponent(data.name)}&lat=${data.lat}&lon=${data.lon}`;
        const response = await axios.get(url);
        setPlaceData(response.data);
      } catch (err) {
        console.error("Failed to fetch place details from server:", err);
      }
    };

    if (!data && name) {
      getData(name);
    }

    if (!placeData && data) {
      fetchDetails();
    }
  }, [name, data, placeData]);

  // Elegant frosted-glass loading skeleton wrapper
  const GlassSkeleton = ({ height = '200px' }) => (
    <Card 
      sx={{ 
        width: '100%', 
        maxWidth: { xs: '100%', md: '90%' },
        mx: 'auto',
        height, 
        background: 'rgba(30, 41, 59, 0.2)', 
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '20px',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
      }}
    >
      <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
        <Skeleton variant='text' sx={{ fontSize: '2rem', background: 'rgba(255,255,255,0.05)' }} />
        <Skeleton variant='text' sx={{ fontSize: '1.2rem', background: 'rgba(255,255,255,0.05)', width: '80%' }} />
        <Skeleton variant='text' sx={{ fontSize: '1.2rem', background: 'rgba(255,255,255,0.05)', width: '60%' }} />
        <Skeleton variant='rectangular' sx={{ flexGrow: 1, borderRadius: '8px', background: 'rgba(255,255,255,0.03)' }} />
      </CardContent>
    </Card>
  );

  return (
    <Box 
      sx={{ 
        width: '100%',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #090d16 0%, #05070a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflowX: 'hidden'
      }}
    >
      <ButtonAppBar />
      
      <Box sx={{ width: '100%', maxWidth: '1200px', flexGrow: 1, px: { xs: 2, md: 4 } }}>
        <Buttons />

        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 4, 
            mt: 2,
            width: '100%'
          }}
        >
          {/* 1. Basic Destination Title */}
          {(placeData && data) ? (
            <Box className="fade-in-element">
              <BasicDetails data={data} des={placeData?.place_details?.description} />
            </Box>
          ) : (
            <GlassSkeleton height="280px;" />
          )}

          {/* 2. Map Visual Overlay */}
          {data ? (
            <Box className="fade-in-element">
              <MapView lat={data?.lat} lon={data?.lon} zoom={14} />
            </Box>
          ) : (
            <GlassSkeleton height="450px" />
          )}

          {/* 3. Rating & AI Reviews Summary */}
          {(placeData && data) ? (
            <Box className="fade-in-element">
              <RatingAndReviews data={placeData} />
            </Box>
          ) : (
            <GlassSkeleton height="500px" />
          )}

          {/* 4. Sentiment Analysis charts */}
          {(placeData && data) ? (
            <Box className="fade-in-element">
              <SentimentAnalysis data={placeData} />
            </Box>
          ) : (
            <GlassSkeleton height="350px" />
          )}

          {/* 5. NearBy recommendations */}
          {data ? (
            <Box className="fade-in-element">
              <NearBy data={data} placeData={placeData} />
            </Box>
          ) : (
            <GlassSkeleton height="300px" />
          )}

          {/* 6. Structured Info Details */}
          {placeData ? (
            <Box className="fade-in-element">
              <StructuredData data={placeData} />
            </Box>
          ) : (
            <GlassSkeleton height="320px" />
          )}

          {/* 7. Categorized Photos Gallery */}
          {placeData && (
            <Box className="fade-in-element">
              <Images placeData={placeData} />
            </Box>
          )}

        </Box>
      </Box>

      <ScrollUp />
      <Footer />
    </Box>
  );
};

export default Details;
