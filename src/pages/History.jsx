import React, { useMemo, useState } from 'react'
import { Typography, Box, Select, MenuItem, Stack, Divider } from '@mui/material'
import Header from '../components/Header/Header'
import Conversation from '../components/Conversation/Conversation';

const History = () => {
    const [chats] = useState(() => {
        const localChats = localStorage.getItem('chat')
        if (!localChats) return []

        try {
            return JSON.parse(localChats)
        } catch {
            return []
        }
    });
    const [option, setOption] = useState('All Ratings')

    const filteredChats = useMemo(() => {
        return option === 'All Ratings'
            ? chats
            : chats.filter(item => item.chat.some(ch => ch.rating === option))
    }, [option, chats])

    const handleChange = (e) => {
        setOption(e.target.value)
    }

    return (
        <Box
            sx={{
                height: '100vh',
                overflow: 'hidden',
                overflowY: 'auto',
                '&::-webkit-scrollbar': {
                    width: '10px',
                },
                '&::-webkit-scrollbar-track': {
                    boxShadow: 'inset 0 0 8px rgba(0,0,0,0.1)',
                    borderRadius: '8px',
                },
                '&::-webkit-scrollbar-thumb': {
                    backgroundColor: 'rgba(151, 133, 186,0.4)',
                    borderRadius: '8px',
                },
            }}
        >
            <Header />

            <Box sx={{ p: { xs: 2, md: 3 } }}>
                <Typography variant="h2" sx={{ textAlign: 'center', mb: 3 }}>
                    Conversation History
                </Typography>

                {chats.length > 0 && (
                    <Stack
                        sx={{
                            flexDirection: 'row',
                            gap: { xs: 0.5, md: 2 },
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Box sx={{ mb: 3 }}>
                            <Typography sx={{ fontSize: 12, mb: 0.5 }}>
                                Filter by rating
                            </Typography>
                            <Select
                                value={option}
                                onChange={handleChange}
                                size="small"
                                sx={{ minWidth: { xs: 1, md: 160 } }}
                            >
                                <MenuItem value="All Ratings">All Ratings</MenuItem>
                                <MenuItem value={1}>1 Star</MenuItem>
                                <MenuItem value={2}>2 Stars</MenuItem>
                                <MenuItem value={3}>3 Stars</MenuItem>
                                <MenuItem value={4}>4 Stars</MenuItem>
                                <MenuItem value={5}>5 Stars</MenuItem>
                            </Select>
                        </Box>
                    </Stack>
                )}

                {chats.length === 0 && (
                    <Typography
                        sx={{
                            textAlign: 'center',
                            p: 3,
                            bgcolor: 'primary.light',
                            borderRadius: 2,
                        }}
                    >
                        No saved chats.
                    </Typography>
                )}

                {chats.length > 0 && filteredChats.length === 0 && (
                    <Typography
                        sx={{
                            textAlign: 'center',
                            p: 3,
                            bgcolor: 'primary.light',
                            borderRadius: 2,
                        }}
                    >
                        No such chats.
                    </Typography>
                )}

                {filteredChats.length > 0 && (
                    <Stack
                        sx={{ gap: 4 }}
                        divider={<Divider sx={{ borderColor: 'primary.bg', opacity: 0.4 }} />}
                    >
                        {filteredChats.map((item, index) => (
                            <Conversation details={item} key={index} />
                        ))}
                    </Stack>
                )}
            </Box>
        </Box>
    )
}

export default History