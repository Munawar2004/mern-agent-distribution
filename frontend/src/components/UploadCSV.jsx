import { useState } from "react";
import axios from "../api/axios";
import "../styles/UploadCSV.css";

const UploadCSV = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const allowedTypes = [
    "text/csv",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setMessage("");
    setError("");

    if (!selectedFile) return;

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Only CSV, XLS, and XLSX files are allowed");
      e.target.value = null;
      return;
    }

    setFile(selectedFile);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setMessage("");
    setError("");
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("/upload", formData);
      setMessage("File uploaded & distributed successfully");
      setFile(null);
    }  catch (err) {
  const backendMsg = err.response?.data?.message;

  if (
    backendMsg &&
    backendMsg.toLowerCase().includes("format")
  ) {
    setError("Format incorrect");
  } else {
    setError(backendMsg || "Upload failed");
    }
   }
  };
  return (
    <div className="upload-csv">
      <h3>Upload CSV / Excel</h3>

      {!file && (
        <input
          type="file"
          accept=".csv,.xls,.xlsx"
          onChange={handleFileChange}
        />
      )}

      {file && (
        <div className="file-preview">
          <span>{file.name}</span>
          <button className="remove-btn" onClick={handleRemoveFile}>
            ✕
          </button>
        </div>
      )}

      <button onClick={handleUpload} disabled={!file}>
        Upload
      </button>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
    </div>
  );
};

export default UploadCSV;
