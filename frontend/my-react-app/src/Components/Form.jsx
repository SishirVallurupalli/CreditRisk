import { Box, Grid, Paper, Typography } from "@mui/material";


export default function Form() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
  <Paper
      elevation={24}
      sx={{
        maxWidth: 1100,
        marginTop: 2,
        marginBottom: 2,
        width: "100%",
        height: "100%",
        overflow: "hidden", // prevents image from overflowing the border
        borderRadius: 2, // adds the curved edges here (MUI spacing unit = 16px)
        flexDirection: "row-reverse",
        alignItems: "center",
      }}
    >
      <Grid container>
        <Grid size={{ xs: 12, md: 12, lg: 9 }}>
          <Box sx={{ p: 2 }}>
            <Typography variant="body1" sx={{ fontSize: 16 }}>
              Form
            </Typography>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              sx={{ fontSize: 12 }}
            >
              1
            </Typography>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              sx={{ fontSize: 12 }}
            >
              2
            </Typography>
            <Typography
              variant="body2"
              sx={{ paddingTop: 1, paddingBottom: 1, fontSize: 14 }}
            >
              3
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, pt: 1 }}>
              4
            </Box>
          </Box>
        </Grid>
        <Grid size={{ xs: 0, md: 0, lg: 3 }}>
          5
        </Grid>
      </Grid>
    </Paper>
    </Box>
  );
}