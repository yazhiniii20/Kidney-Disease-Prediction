import { useState } from "react";
import { Box, TextField, Button, Typography, Card, CardContent } from "@mui/material";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    if (!form.name || !form.email || !form.password) {
      setMessage("⚠ Please fill out all fields.");
      return;
    }

    const res = await fetch("http://localhost:8000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.status === 200) {
        setMessage("🎉 Account created! Redirecting...");
        setTimeout(() => {
          window.location.href = "/login";
        }, 1200);        
    } else {
      setMessage("❌ Email already exists or invalid input.");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
      <Card sx={{ width: 400, p: 2, background: "#F0F8FF", borderRadius: "20px" }}>
        <CardContent>
          <Typography variant="h5" sx={{ textAlign: "center", mb: 3, color: "#00BFFF" }}>
            Create Account
          </Typography>

          <TextField
            fullWidth
            label="Full Name"
            name="name"
            sx={{ mb: 2 }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            sx={{ mb: 2 }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            sx={{ mb: 3 }}
            onChange={handleChange}
          />

          <Button fullWidth variant="contained" sx={{ borderRadius: "50px" }} onClick={submitForm}>
            Sign Up
          </Button>

          {message && (
            <Typography sx={{ textAlign: "center", mt: 2, color: "red" }}>{message}</Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
