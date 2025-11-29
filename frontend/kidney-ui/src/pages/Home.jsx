import { Box, Button, Typography } from "@mui/material";
import heroImage from "../assets/kidney.png"; // We'll add this later

export default function Home() {
  return (
    <Box sx={{ display: "flex", alignItems: "center", padding: "80px" }}>
      
      {/* Left Text Section */}
      <Box sx={{ width: "50%" }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
          Precision Kidney Stone Detection
        </Typography>

        <Typography sx={{ fontSize: "18px", mb: 4 }}>
          Powered by U-Net segmentation & MobileNetV3 classification for accurate medical screening.
        </Typography>

        <Button variant="contained" size="large" sx={{ borderRadius: "50px", px: 4 }}>
          Launch Diagnosis
        </Button>
      </Box>

      {/* Right Illustration */}
      <Box sx={{ width: "50%", display: "flex", justifyContent: "center" }}>
        <img src={heroImage} alt="kidney" width="380px" />
      </Box>

    </Box>
  );
}
