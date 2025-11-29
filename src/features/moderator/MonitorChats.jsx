export default function MonitorChats() {
  const logs = [
    "Citizen: Garbage issue in sector 5",
    "Politician: Will be resolved by tomorrow",
    "Citizen: Thank you sir"
  ];

  return (
    <div>
      <h2>Monitor Communication</h2>
      {logs.map((l, i) => (
        <p key={i}>• {l}</p>
      ))}
    </div>
  );
}