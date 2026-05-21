import React, { useState } from 'react'
import { Box, Stack, Typography, Modal, IconButton, TextField, Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import Bulb from '../../assets/bulb.png';

const FeedbackModal = ({ open, handleClose, chatId, updateChat }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault()
        updateChat(prev => (
            prev.map(item => {
                if (item.id === chatId) {
                    return { ...item, feedback: input }
                } else {
                    return { ...item }
                }
            })
        ));
        setInput('');
        handleClose();
    }

    return (
        <Modal open={open} onClose={handleClose}>
            <Box
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '95%',
                    bgcolor: 'primary.bgtheme',
                    boxShadow: 24,
                    p: { xs: 2, md: 3 },
                    maxWidth: 720,
                    borderRadius: '10px',
                }}
            >
                <Stack
                    sx={{
                        flexDirection: 'row',
                        gap: 2,
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <Stack
                        sx={{
                            flexDirection: 'row',
                            gap: { xs: 0.5, md: 2 },
                            alignItems: 'center',
                        }}
                    >
                        <Box component="img" src={Bulb} sx={{ width: { xs: 20, md: 24 } }} />
                        <Typography sx={{ fontSize: { xs: 14, md: 18 } }}>
                            Provide Additional Feedback
                        </Typography>
                    </Stack>

                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Stack>

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '12px',
                        pt: 3,
                    }}
                >
                    <TextField
                        multiline
                        rows={6}
                        sx={{ width: 1 }}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        required
                    />
                    <Button variant="contained" type="submit">
                        Submit
                    </Button>
                </Box>
            </Box>
        </Modal>
    )
}

export default FeedbackModal