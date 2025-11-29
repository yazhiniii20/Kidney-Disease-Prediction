import { useState } from "react";
import { Box, TextField, Button, Typography, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    const res = await fetch("http://localhost:8000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.status === 200) {
      // Save auth session data
      console.log("LOGIN RESPONSE:", data);
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("username", data.name);
      localStorage.setItem("loggedIn", true);
      navigate("/dashboard", { replace: true });
    } else {
      setMessage(data.detail || "❌ Invalid login credentials.");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
      <Card sx={{ width: 400, p: 2, background: "#F0F8FF", borderRadius: "20px" }}>
        <CardContent>
          <Typography variant="h5" sx={{ textAlign: "center", mb: 3, color: "#00BFFF" }}>
            Welcome Back
          </Typography>

          <TextField
            fullWidth
            label="Email"
            name="email"
            sx={{ mb: 2 }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            type="password"
            name="password"
            label="Password"
            sx={{ mb: 3 }}
            onChange={handleChange}
          />

          <Button fullWidth variant="contained" sx={{ borderRadius: "50px", mt: 2 }} onClick={submitForm}>
            Login
          </Button>

          {message && (
            <Typography sx={{ textAlign: "center", mt: 2, color: "red" }}>{message}</Typography>
          )}

          <Typography sx={{ textAlign: "center", mt: 3 }}>
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              style={{ color: "#00BFFF", cursor: "pointer", fontWeight: "bold" }}
            >
              Register
            </span>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
