import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

export default function BasicTable({ compareList }) {
  return (
    <TableContainer 
      component={Paper} 
      sx={{ 
        background: 'rgba(15, 23, 42, 0.4)',
        boxShadow: 'none',
        borderRadius: '0px'
      }}
    >
      <Table sx={{ minWidth: 600 }} aria-label="comparison table">
        <TableHead>
          <TableRow sx={{ background: 'rgba(255, 255, 255, 0.02)' }}>
            <TableCell sx={{ color: '#ffffff', fontWeight: 800, fontFamily: "'Outfit', sans-serif", borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>Name</TableCell>
            <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 800, fontFamily: "'Outfit', sans-serif", borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>Rating ⭐</TableCell>
            <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 800, fontFamily: "'Outfit', sans-serif", borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>Sentiment 🤖</TableCell>
            <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 800, fontFamily: "'Outfit', sans-serif", borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>Price range</TableCell>
            <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 800, fontFamily: "'Outfit', sans-serif", borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>Opening hours 🕐</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {compareList.map((row) => (
            <TableRow
              key={row.name}
              sx={{ 
                '&:last-child td, &:last-child th': { border: 0 },
                '&:hover': { background: 'rgba(255, 255, 255, 0.02)' },
                transition: 'background 0.2s ease'
              }}
            >
              <TableCell 
                component="th" 
                scope="row" 
                sx={{ 
                  color: '#ffffff', 
                  fontWeight: 700, 
                  fontFamily: "'Inter', sans-serif",
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)' 
                }}
              >
                {row.name}
              </TableCell>
              <TableCell 
                align="right" 
                sx={{ 
                  color: '#f59e0b', 
                  fontWeight: 700, 
                  fontSize: '1rem',
                  fontFamily: "'Inter', sans-serif",
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)' 
                }}
              >
                {row.rating} ⭐
              </TableCell>
              <TableCell 
                align="right" 
                sx={{ 
                  color: row.sentiment.toLowerCase().includes('pos') ? '#10b981' : row.sentiment.toLowerCase().includes('neg') ? '#f43f5e' : '#cbd5e1', 
                  fontWeight: 700, 
                  fontFamily: "'Inter', sans-serif",
                  textTransform: 'uppercase',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)' 
                }}
              >
                {row.sentiment}
              </TableCell>
              <TableCell 
                align="right" 
                sx={{ 
                  color: '#06b6d4', 
                  fontWeight: 600, 
                  fontFamily: "'Inter', sans-serif",
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)' 
                }}
              >
                {row.price}
              </TableCell>
              <TableCell 
                align="right" 
                sx={{ 
                  color: '#cbd5e1', 
                  fontFamily: "'Inter', sans-serif",
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)' 
                }}
              >
                {row.hours}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
