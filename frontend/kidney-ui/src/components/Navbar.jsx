import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      setLoggedIn(!!token);
    };
  
    checkAuth();
    window.addEventListener("storage", checkAuth);
  
    return () => window.removeEventListener("storage", checkAuth);
  }, []);
  

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleStartDiagnosis = () => {
    if (loggedIn) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <AppBar position="sticky" elevation={1} sx={{ background: "#FFFFFF" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        <Typography sx={{ fontSize: "22px", fontWeight: 700, color: "#00BFFF" }}>
          KidneySense
        </Typography>

        <Box sx={{ display: "flex", gap: 4 }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/dashboard" style={linkStyle}>Demo</Link>
          <Link to="/model" style={linkStyle}>Model</Link>
          <Link to="/team" style={linkStyle}>Team</Link>
        </Box>

        {/* ---- AUTH BUTTON LOGIC ---- */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button variant="contained" sx={{ borderRadius: "50px", px: 3 }} onClick={handleStartDiagnosis}>
            Start Diagnosis
          </Button>

          {loggedIn ? (
            <Button variant="outlined" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button variant="outlined" onClick={() => navigate("/login")}>
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#2F4F4F",
  fontSize: "16px",
  fontWeight: 500,
};
