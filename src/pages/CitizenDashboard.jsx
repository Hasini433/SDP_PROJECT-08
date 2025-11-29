import React, { useState } from "react";

function CitizenDashboard() {
  const [showIssueBox, setShowIssueBox] = useState(false);
  const [issueText, setIssueText] = useState("");

  // ✅ Paste your handleSubmit HERE
  const handleSubmit = () => {
    const existing = JSON.parse(localStorage.getItem("citizenReports")) || [];

    const newReport = {
      message: issueText,
      date: new Date().toLocaleString()
    };

    localStorage.setItem(
      "citizenReports",
      JSON.stringify([...existing, newReport])
    );

    alert("Issue submitted!");

    setIssueText(""); // clear text box
    setShowIssueBox(false); // hide box after submit
  };

  return (
    <div>
      <h1>Citizen Dashboard</h1>
      <p>Welcome! You can report issues, give feedback, and view politician updates.</p>

      <button onClick={() => setShowIssueBox(true)}>Report an Issue</button>
      <button>View Updates</button>

      {showIssueBox && (
        <div style={{ marginTop: "20px" }}>
          <textarea
            placeholder="Describe your issue..."
            rows="5"
            cols="50"
            value={issueText}
            onChange={(e) => setIssueText(e.target.value)}
            style={{ padding: "10px", fontSize: "16px" }}
          ></textarea>

          <br />
          <button style={{ marginTop: "10px" }} onClick={handleSubmit}>
            Submit Issue
          </button>
        </div>
      )}
    </div>
  );
}

export default CitizenDashboard;
