import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Container,
  CssBaseline,
  Tab,
  Tabs,
  ThemeProvider,
  Typography,
  createTheme,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PercentIcon from "@mui/icons-material/Percent";
import HikeByPercentage from "./components/HikeByPercentage";
import HikeBySalary from "./components/HikeBySalary";

const theme = createTheme({
  palette: {
    primary: { main: "#1976d2" },
    success: { main: "#2e7d32" },
    background: { default: "#f0f4f8" },
  },
  shape: { borderRadius: 12 },
});

interface TabPanelProps {
  children: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <Box role="tabpanel" hidden={value !== index}>
      {value === index && <Box>{children}</Box>}
    </Box>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          pt: { xs: 3, sm: 6 },
          pb: 6,
          px: 2,
        }}
      >
        <Container maxWidth="sm" disableGutters>
          <Typography
            variant="h4"
            gutterBottom
            sx={{ fontWeight: 700, textAlign: "center", color: "primary.main" }}
          >
            Salary Hike Calculator
          </Typography>
          <Typography
            variant="body2"
            sx={{ textAlign: "center", color: "text.secondary", mb: 3 }}
          >
            Calculate your new salary or find out your hike percentage.
          </Typography>

          <Card elevation={4} sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Tabs
                value={activeTab}
                onChange={(_e, val) => setActiveTab(val)}
                variant="fullWidth"
                sx={{ mb: 1, borderBottom: 1, borderColor: "divider" }}
              >
                <Tab
                  icon={<TrendingUpIcon />}
                  iconPosition="start"
                  label="Salary by Hike %"
                  sx={{ textTransform: "none", fontWeight: 600 }}
                />
                <Tab
                  icon={<PercentIcon />}
                  iconPosition="start"
                  label="Hike % by Salary"
                  sx={{ textTransform: "none", fontWeight: 600 }}
                />
              </Tabs>

              <TabPanel value={activeTab} index={0}>
                <HikeByPercentage />
              </TabPanel>
              <TabPanel value={activeTab} index={1}>
                <HikeBySalary />
              </TabPanel>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
