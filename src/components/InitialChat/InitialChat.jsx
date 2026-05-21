import React from "react";
import { Box, Typography, Stack, Grid } from "@mui/material";
import CenterLogo from "../../assets/center-logo.png";
import Card from "./Card";

const InitialChat = ({ generateResponse }) => {
  const initialData = [
    {
      heading: "Hi, what is the weather",
      subtext: "Get immediate AI generated response",
    },
    {
      heading: "Hi, what is my location",
      subtext: "Get immediate AI generated response",
    },
    {
      heading: "Hi, what is the temperature",
      subtext: "Get immediate AI generated response",
    },
    {
      heading: "Hi, how are you",
      subtext: "Get immediate AI generated response",
    },
  ];

  return (
    <Stack
      sx={{
        height: 1,
        justifyContent: "flex-end",
        p: { xs: 2, md: 3 },
      }}
    >
      <Stack
        sx={{
          alignItems: "center",
          gap: 2,
          my: 5,
        }}
      >
        <Typography variant="h2">How Can I Help You Today?</Typography>
        <Box
          component="img"
          src={CenterLogo}
          alt="App Center Logo"
          sx={{
            height: { xs: 42, md: 70 },
            width: { xs: 42, md: 70 },
            boxShadow: 4,
            borderRadius: "50%",
          }}
        />
      </Stack>

      <Grid container spacing={{ xs: 1, md: 3 }}>
        {initialData.map((item) => (
          <Grid key={item.heading} size={{ xs: 12, md: 6 }}>
            <Card
              heading={item.heading}
              subheading={item.subtext}
              handleClick={generateResponse}
            />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
};

export default InitialChat;