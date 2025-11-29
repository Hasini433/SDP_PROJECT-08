export default function ManageUsers() {
  const users = [
    { name: "Hasini", role: "Citizen" },
    { name: "Kumar", role: "Politician" },
    { name: "Sita", role: "Moderator" }
  ];

  return (
    <div>
      <h2>Manage Users</h2>

      {users.map((u, i) => (
        <div key={i} style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
          <p>Name: {u.name}</p>
          <p>Role: {u.role}</p>
          <button>Remove</button>
        </div>
      ))}
    </div>
  );
}