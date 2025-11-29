import React, { useState } from "react";

function ModeratorDashboard() {
  const [showReports, setShowReports] = useState(false);
  const [reports, setReports] = useState([]);

  const handleViewReports = () => {
    const savedReports =
      JSON.parse(localStorage.getItem("citizenReports")) || [];
    setReports(savedReports);
    setShowReports(true);
  };

  return (
    <div>
      <h1>Moderator Dashboard</h1>
      <p>Monitor communication and ensure respectful behavior.</p>

      <button onClick={handleViewReports}>View Reports</button>
      <button>Manage Conflicts</button>

      {/* Show reports */}
      {showReports && (
        <div style={{ marginTop: "20px" }}>
          <h2>Citizen Reports</h2>

          {reports.length === 0 ? (
            <p>No reports submitted yet.</p>
          ) : (
            reports.map((rep, index) => (
              <div
                key={index}
                style={{
                  padding: "10px",
                  margin: "10px 0",
                  background: "#fff",
                  borderRadius: "5px"
                }}
              >
                <p><strong>Report:</strong> {rep.message}</p>
                <p style={{ fontSize: "12px", color: "gray" }}>
                  Submitted on: {rep.date}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default ModeratorDashboard;
