import React, { useEffect, useRef, useState } from 'react'
import { TextField, Box, Button, Stack, Snackbar } from '@mui/material'
import { Link } from 'react-router-dom'

const Chat = ({ generateResponse, setScroll, chat, clearChat }) => {
    const [input, setInput] = useState('')
    const inputRef = useRef(null)
    const [showSnackbar, setShowSnackbar] = useState(false)

    const handleSave = () => {
        const chat_history = JSON.parse(localStorage.getItem('chat')) || [];
        const date = new Date();
        localStorage.setItem('chat', JSON.stringify([{ chat: chat, datetime: date }, ...chat_history]));
        clearChat();
        setShowSnackbar(true)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        generateResponse(input)
        setInput('')
        setScroll(prev => !prev)
    }

    useEffect(() => {
        inputRef.current.focus()
    }, [])

    return (
        <Box
            sx={{
                flexShrink: 0,
                px: { xs: 0.5, md: 3 },
                pb: { xs: 1, md: 3 },
            }}
        >
            <Box component="form" onSubmit={handleSubmit}>
                <Stack
                    sx={{
                        flexDirection: 'row',
                        gap: { xs: 0.5, md: 2 },
                    }}
                >
                    <TextField
                        slotProps={{
                            input: {
                                placeholder: 'Message Bot AI...',
                                ref: inputRef,
                                sx: {
                                    fontSize: { xs: 12, md: 16 },
                                    paddingLeft: { xs: 1, md: 2 },
                                    paddingRight: { xs: 1, md: 2 },
                                },
                            },
                        }}
                        sx={{
                            flex: 1,
                            bgcolor: 'primary.light',
                            borderRadius: 1,
                        }}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        required
                    />
                    <Button
                        variant="contained"
                        type="submit"
                        sx={{
                            fontSize: { xs: 12, md: 16 },
                            '@media (max-width:767px)': {
                                minWidth: 0,
                                paddingLeft: 1.5,
                                paddingRight: 1.5,
                            },
                        }}
                    >
                        Ask
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={!chat.length > 0}
                        sx={{
                            fontSize: { xs: 12, md: 16 },
                            '@media (max-width:767px)': {
                                minWidth: 0,
                                paddingLeft: 1.5,
                                paddingRight: 1.5,
                            },
                        }}
                    >
                        Save
                    </Button>
                </Stack>
            </Box>

            <Snackbar
                open={showSnackbar}
                message="Chat saved."
                onClose={() => setShowSnackbar(false)}
                autoHideDuration={5000}
                action={
                    <Link to="/history">
                        <Button size="small">See past conversations</Button>
                    </Link>
                }
            />
        </Box>
    )
}

export default Chat