import React, { useState } from "react";

function PoliticianDashboard() {
  const [showUpdateBox, setShowUpdateBox] = useState(false);
  const [updateText, setUpdateText] = useState("");

  const [showReports, setShowReports] = useState(false);
  const [reports, setReports] = useState([]);

  // Submit politician update (optional)
  const handleUpdateSubmit = () => {
    alert("Update posted: " + updateText);
    setUpdateText("");
    setShowUpdateBox(false);
  };

  // 🔥 Read all citizen reports from localStorage
  const handleViewReports = () => {
    const savedReports =
      JSON.parse(localStorage.getItem("citizenReports")) || [];
    setReports(savedReports);
    setShowReports(true);
  };

  return (
    <div>
      <h1>Politician Dashboard</h1>
      <p>Respond to citizen issues and post updates.</p>

      {/* Buttons */}
      <button onClick={() => setShowUpdateBox(true)}>Post Update</button>
      <button onClick={handleViewReports}>View Reported Issues</button>

      {/* ===== POST UPDATE TEXTBOX ===== */}
      {showUpdateBox && (
        <div style={{ marginTop: "20px" }}>
          <textarea
            placeholder="Write your update..."
            rows="5"
            cols="50"
            value={updateText}
            onChange={(e) => setUpdateText(e.target.value)}
            style={{ padding: "10px", fontSize: "16px" }}
          ></textarea>

          <br />
          <button style={{ marginTop: "10px" }} onClick={handleUpdateSubmit}>
            Submit Update
          </button>
        </div>
      )}

      {/* ===== SHOW CITIZEN REPORTED ISSUES ===== */}
      {showReports && (
        <div style={{ marginTop: "30px" }}>
          <h2>Reported Issues</h2>

          {reports.length === 0 ? (
            <p>No reports submitted yet.</p>
          ) : (
            reports.map((r, index) => (
              <div
                key={index}
                style={{
                  padding: "12px",
                  marginTop: "10px",
                  background: "white",
                  borderRadius: "6px",
                }}
              >
                <p><strong>Issue:</strong> {r.message}</p>
                <p style={{ color: "gray", fontSize: "12px" }}>
                  Submitted on: {r.date}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default PoliticianDashboard;
