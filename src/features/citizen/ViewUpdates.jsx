// src/features/citizen/ViewUpdates.jsx
import React from "react";

export default function ViewUpdates() {
  const updates = [
    "Road repair work completed in Zone 3.",
    "New public meeting scheduled on Monday.",
    "Sanitation drive from next week."
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Recent Updates</h2>
      <ul>
        {updates.map((u, i) => (
          <li key={i} style={{ margin: "8px 0" }}>{u}</li>
        ))}
      </ul>
    </div>
  );
}