import "./App.css";
import Header from "./Components/Header";
import Form from "./Components/Form";
import { Box, ThemeProvider } from "@mui/material";
import theme from "./Components/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ paddingTop: "100px" }}>
        <Header />
        <Form />
      </Box>
    </ThemeProvider>
  );
}

export default App;