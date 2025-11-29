import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import {
  Box, Button, Typography, Card, CardContent,
} from "@mui/material";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Dashboard() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const storedName = localStorage.getItem("username");
  //const token = localStorage.getItem("token");
  useEffect(() => {
    const timer = setTimeout(() => {
      const auth = localStorage.getItem("token");
      if (!auth) navigate("/login");
    }, 150);
  
    return () => clearTimeout(timer);
  }, [navigate]);  
  const reportRef = useRef(null);
  const onDrop = (acceptedFiles) => {
    const uploadedFile = acceptedFiles[0];
    setFile(uploadedFile);
    setPreview(URL.createObjectURL(uploadedFile));
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "image/*",
  });

  const analyzeImage = async () => {
    if (!file) return alert("⚠️ Please upload an image.");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:8000/predict", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  const downloadPDF = async () => {
    const element = reportRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 190;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.setFontSize(18);
    pdf.text("KidneySense Medical Report", 15, 15);

    pdf.setFontSize(11);
    pdf.text(`Patient Name: ${storedName}`, 15, 25);
    pdf.text(`Date: ${new Date().toLocaleDateString()}`, 15, 31);

    pdf.addImage(imgData, "PNG", 10, 40, imgWidth, imgHeight);

    pdf.save(`KidneySense_Report_${storedName}.pdf`);
  };

  return (
    <Box sx={{ p: 5 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center" }}>
        Live Kidney Analysis
      </Typography>

      <Typography sx={{ textAlign: "center", color: "#00BFFF", mb: 3 }}>
        👋 Welcome, <b>{storedName}</b>
      </Typography>

      {!preview && (
        <Box {...getRootProps()} sx={{
          border: "2px dashed #87CEEB",
          background: "#F0F8FF",
          height: "200px",
          borderRadius: "20px",
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
        }}>
          <input {...getInputProps()} />
          <Typography>Drag & drop CT scan or click to upload</Typography>
        </Box>
      )}

      {preview && (
        <Box sx={{ mt: 4, display: "flex", gap: 4 }}>
          <Box sx={{ flex: 1, textAlign: "center" }}>
            <img src={preview} alt="scan" style={{ width: "90%", borderRadius: "15px" }} />
            <Button variant="outlined" sx={{ mt: 2 }} onClick={() => window.location.reload()}>
              Upload Another
            </Button>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Button variant="contained" fullWidth sx={{ borderRadius: "50px" }} disabled={loading} onClick={analyzeImage}>
              {loading ? "Processing..." : "Analyze Scan"}
            </Button>

            {result && (
              <>
                <Card ref={reportRef} sx={{ mt: 3, background: "#F0F8FF" }}>
                  <CardContent>
                    <Typography variant="h6">Diagnosis Result</Typography>
                    <Typography><b>Prediction:</b> {result.prediction}</Typography>
                    <Typography><b>Confidence:</b> {result.confidence}</Typography>
                  </CardContent>
                </Card>

                <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={downloadPDF}>
                  Download Report PDF
                </Button>
              </>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}
