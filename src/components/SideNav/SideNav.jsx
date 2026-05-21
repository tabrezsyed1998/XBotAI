import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../theme/ThemeContext";
import { Box, Typography, Button, Stack } from "@mui/material";
import Logo from "../../assets/logo.png";
import PostAddIcon from "@mui/icons-material/PostAdd";

const SideNav = ({ setChat, closeMenu }) => {
  const { mode } = useContext(ThemeContext);

  return (
    <>
      <Box
        component="div"
        sx={{
          width: "100%",
          height: "47px",
          padding: "0px",
          display: "block",
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Link to={"/"} style={{ textDecoration: "none" }}>
            <Stack
              onClick={() => {
                setChat([]);
                closeMenu();
              }}
              sx={{
                bgcolor: "primary.main",
                flexDirection: "row",          // ✅ v9: use flexDirection inside sx
                alignItems: "center",           // ✅ v9: inside sx
                justifyContent: "space-between", // ✅ v9: inside sx
                py: 1,
                px: { xs: 2, md: 3 },
                "&:hover": {
                  bgcolor: "primary.bg",
                },
              }}
            >
              <img
                src={Logo}
                width={33.58}
                height={32}
                style={{ borderRadius: "10px" }}
                alt="logo"
              />
              <Typography
                variant="h6"
                noWrap
                sx={{
                  fontWeight: 400,
                  fontSize: "20px",
                  lineHeight: "22.98px",
                  color: "text.primary",
                  textDecoration: "none",
                }}
              >
                New Chat
                <PostAddIcon
                  sx={{
                    ml: "25px",
                    mt: "-5px",
                    verticalAlign: "middle",
                    color: "text.primary",  // ✅ use sx instead of style for MUI icons
                  }}
                />
              </Typography>
            </Stack>
          </Link>
        </Box>

        <Box
          component="div"
          sx={{
            padding: "10px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Link to={"/history"} style={{ textDecoration: "none", width: "100%" }}>
            <Button
              variant="contained"
              onClick={closeMenu}
              fullWidth                         // ✅ cleaner than width: "100%" in sx
              sx={{
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "18.38px",
                color: "#414146",
                height: "39px",
                borderRadius: "10px",
                backgroundColor:
                  mode === "light" ? "primary.dark" : "text.primary",
              }}
            >
              Past Conversations
            </Button>
          </Link>
        </Box>
      </Box>
    </>
  );
};

export default SideNav;