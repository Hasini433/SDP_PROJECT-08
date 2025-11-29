export default function RespondIssue() {
  const issues = [
    "Street light not working.",
    "Garbage not collected in my area.",
    "Water supply issue since 3 days."
  ];

  return (
    <div>
      <h2>Respond to Citizen Issues</h2>

      {issues.map((issue, index) => (
        <div key={index} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
          <p><b>Issue:</b> {issue}</p>
          <button>Send Response</button>
        </div>
      ))}
    </div>
  );
}