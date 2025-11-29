import { ThemeProvider } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { theme } from "./theme";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Model from "./pages/Model";
import Team from "./pages/Team";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={localStorage.getItem("token") ? <Dashboard /> : <Login />}/>
          <Route path="/model" element={<Model />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
