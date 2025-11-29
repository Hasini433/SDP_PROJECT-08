import { useState } from "react";

export default function ReportIssue() {
  const [issue, setIssue] = useState("");

  const submitIssue = () => {
    alert("Issue submitted: " + issue);
    setIssue("");
  };

  return (
    <div>
      <h2>Report an Issue</h2>
      <textarea
        placeholder="Describe your issue..."
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        rows="4"
        cols="40"
      />

      <br /><br />
      <button onClick={submitIssue}>Submit</button>
    </div>
  );
}