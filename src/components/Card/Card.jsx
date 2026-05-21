import React, { useEffect, useState } from 'react'
import { Box, Stack, Typography, IconButton, Rating } from '@mui/material'
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import ai from '../../assets/logo.png'
import human from '../../assets/user.png'
import { convertTimestampToTime } from '../../utils';

const Card = ({ details, showFeedbackModal, updateChat, setSelectedChatId, readOnly = false }) => {
  const [isRating, setIsRating] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (isRating) {
      updateChat(prev => (
        prev.map(item => {
          if (item.id === details.id) {
            return { ...item, rating: rating || 0 }
          } else {
            return { ...item }
          }
        })
      ))
    }
  }, [isRating, rating, details.id, updateChat]);

  return (
    <Stack
      sx={{
        p: { xs: 1, md: 2 },
        boxShadow: '0 0 4px rgba(0,0,0,0.1)',
        borderRadius: 1,
        flexDirection: 'row',
        gap: { xs: 1, md: 3 },
        bgcolor: readOnly ? 'primary.main' : 'primary.light',
        '&:hover .feedback-btns': {
          visibility: 'visible',
          opacity: 1,
        },
      }}
    >
      <Box
        component="img"
        src={details.type === "AI" ? ai : human}
        sx={{
          height: { xs: 30, md: 68 },
          width: { xs: 30, md: 68 },
          borderRadius: '50%',
          objectFit: 'cover',
          flexShrink: 0,
        }}
      />
      <Box>
        <Typography
          component="span"
          sx={{
            display: 'block',
            fontWeight: 700,
            fontSize: { xs: 14, md: 16 },
          }}
        >
          {details.type === "AI" ? 'Soul AI' : 'You'}
        </Typography>
        <Typography sx={{ fontSize: { xs: 12, md: 16 } }}>
          {details.text}
        </Typography>
        <Stack
          sx={{
            flexDirection: 'row',
            gap: 2,
            alignItems: 'center',
            mt: 1,
          }}
        >
          <Typography sx={{ fontSize: { xs: 8, md: 12 }, color: 'text.secondary' }}>
            {convertTimestampToTime(details.time)}
          </Typography>
          {(details.type === "AI" && !readOnly) && (
            <Stack
              className="feedback-btns"
              sx={{
                flexDirection: 'row',
                visibility: { xs: 'visible', md: 'hidden' },
                opacity: { xs: 1, md: 0 },
                transition: 'opacity 400ms ease',
              }}
            >
              <IconButton size="small" onClick={() => setIsRating(prev => !prev)}>
                {!isRating && <ThumbUpOffAltIcon fontSize="inherit" />}
                {isRating && <ThumbUpAltIcon fontSize="inherit" />}
              </IconButton>
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedChatId(details.id);
                  showFeedbackModal();
                }}
              >
                <ThumbDownOffAltIcon fontSize="inherit" />
              </IconButton>
            </Stack>
          )}
        </Stack>
        {((isRating || details.rating > 0) && details.type === "AI") && (
          <Box sx={{ pt: { xs: 1, md: 2 } }}>
            <Typography
              component="legend"
              sx={{ fontSize: { xs: 10, md: 12 }, mb: 0.5 }}
            >
              {readOnly ? 'Rating:' : 'Rate this response:'}
            </Typography>
            <Rating
              name="simple-controlled"
              value={details.rating > 0 ? details.rating : rating}
              onChange={(event, newValue) => setRating(newValue)}
              sx={{ width: 'auto' }}
              readOnly={readOnly}
            />
          </Box>
        )}
        {details.feedback && (
          <Typography sx={{ pt: 1, fontSize: { xs: 10, md: 16 } }}>
            <Box component="span" sx={{ fontWeight: 600 }}> Feedback: </Box>
            <Box component="span">{` ${details.feedback}`}</Box>
          </Typography>
        )}
      </Box>
    </Stack>
  )
}

export default Card