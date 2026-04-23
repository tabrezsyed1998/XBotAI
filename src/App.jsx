import React, { useEffect, useState } from 'react';
import { ThemeContext } from './theme/ThemeContext';
import { Box, createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import { SnackbarProvider } from 'notistack';
import { getThemePallete } from './theme/ThemePallete';
import { Outlet } from 'react-router-dom'

function App() {
  const [mode, setMode] = useState(localStorage.getItem('theme') || 'light');
 

  const theme = React.useMemo(() => createTheme(getThemePallete(mode)), [mode]);

  useEffect(() => {

    localStorage.setItem('theme', mode)

  }, [mode])

  return (
    <ThemeContext.Provider value={{ mode: mode, setMode: setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SnackbarProvider maxSnack={3}>
          <Outlet  />       
        </SnackbarProvider>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export default App;
