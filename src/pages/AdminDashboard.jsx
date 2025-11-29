import React, { useState } from "react";

function AdminDashboard() {
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", role: "Citizen" },
    { id: 2, name: "Maria Paul", role: "Moderator" },
    { id: 3, name: "Kiran", role: "Politician" },
  ]);

  const [newUser, setNewUser] = useState({ name: "", role: "" });

  // Add User
  const addUser = () => {
    if (!newUser.name || !newUser.role) return alert("Enter all fields!");
    setUsers([...users, { id: Date.now(), ...newUser }]);
    setNewUser({ name: "", role: "" });
  };

  // Delete User
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="cards">
        <div className="card">Total Users: {users.length}</div>
        <div className="card">System Status: Active</div>
        <div className="card">Roles Managed: 4</div>
      </div>

      {/* Add User Form */}
      <div className="add-user-box">
        <h3>Add New User</h3>

        <input
          type="text"
          placeholder="User Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />

        <select
          value={newUser.role}
          onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
        >
          <option value="">Select Role</option>
          <option value="Citizen">Citizen</option>
          <option value="Politician">Politician</option>
          <option value="Moderator">Moderator</option>
          <option value="Admin">Admin</option>
        </select>

        <button onClick={addUser}>Add User</button>
      </div>

      {/* User Table */}
      <h2>Manage Users</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.role}</td>

              <td>
                <button className="delete-btn" onClick={() => deleteUser(user.id)}>
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default AdminDashboard;
