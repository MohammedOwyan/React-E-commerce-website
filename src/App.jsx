import TopNav from "./header/TopNav";
import MidNav from "./header/MidNav";
import LowerNav from "./header/LowerNav";
// import Typography from "@mui/material/Typography";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Hero from "./hero/Hero";

function App() {
  const [theme, colorMode] = useMode();
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline/>    
        <TopNav />
        <MidNav />
        <LowerNav />
        <Hero/>
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export default App;
