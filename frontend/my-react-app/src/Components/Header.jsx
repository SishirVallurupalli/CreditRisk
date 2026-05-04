import { AppBar, Toolbar, Box, Button, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "transparent",

        boxShadow: "none",
        borderBottom: "none",
        display: { xs: "none", sm: "flex" },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "center",
          backgroundColor: "transparent",
        }}
      >
        <Box
      sx={{
        padding: "50px",
        px: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant="h3" sx={{ textAlign: "center", paddingBottom: 4, color: "#FFFFFF" }}>
        Credit Risk Form
      </Typography>
      {/* <ConsoleBox /> */}
    </Box>
      </Toolbar>
    </AppBar>
  );
}