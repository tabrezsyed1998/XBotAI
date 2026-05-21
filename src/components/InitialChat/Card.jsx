import React from 'react';
import { Box, Typography, Stack, IconButton } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

const Card = ({ heading, subheading, handleClick }) => {
  return (
    <Stack
      onClick={() => handleClick(heading)}
      sx={{
        bgcolor: 'primary.light',
        p: { xs: 1.2, md: 3 },
        borderRadius: 1,
        boxShadow: '0 0 12px rgba(0,0,0,0.1)',
        flexDirection: 'row',
        gap: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer',
        transition: 'background 200ms ease',
        '&:hover': {
          bgcolor: 'primary.bglight'
        },
        '&:hover .MuiIconButton-root': {
          opacity: 1
        }
      }}
    >
      <Box>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: { xs: 14, md: 20 }
          }}
        >
          {heading}
        </Typography>
        <Typography
          sx={{
            color: 'text.secondary',
            fontSize: { xs: 10, md: 16 }
          }}
        >
          {subheading}
        </Typography>
      </Box>
      <IconButton
        size="small"
        sx={{
          opacity: 0,
          bgcolor: 'primary.bglight',
          transition: 'opacity 400ms ease'
        }}
      >
        <ArrowUpwardIcon fontSize="inherit" />
      </IconButton>
    </Stack>
  );
};

export default Card;