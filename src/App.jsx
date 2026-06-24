import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define an async function to handle the fetch
    const fetchUsers = async () => {
      try {
        // 1. Attempt to fetch the data
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // 2. Handle invalid responses (e.g., 404 Not Found, 500 Server Error)
        if (!response.ok) {
          throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const data = await response.json();

        // 3. Handle empty data scenarios
        if (!data || data.length === 0) {
          throw new Error("No user data was found.");
        }

        // 4. Success! Save data to state
        setUsers(data);
        setError(null);

      } catch (err) {
        // 5. Catch network errors or unexpected exceptions
        console.error("Fetch error:", err);
        setError(err.message || "An unexpected error occurred while fetching data.");
      } finally {
        // 6. The finally block always runs at the end, whether success or fail.
        // It is the perfect place to turn off the loading screen.
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // UI rendering for the Loading phase
  if (isLoading) {
    return (
      <div className="status-container">
        <div className="spinner"></div>
        <h2>Fetching user data...</h2>
      </div>
    );
  }

  // UI rendering for the Error phase
  if (error) {
    return (
      <div className="status-container error-state">
        <h2>⚠️ Error Loading Data</h2>
        <p>{error}</p>
        <button className="retry-btn" onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  // UI rendering for the Success phase (The Table)
  return (
    <div className="app-container">
      <div className="header-section">
        <h1>User Directory</h1>
        <p>Task 12: API Integration with try-catch-finally</p>
      </div>

      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Website</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="id-col">{user.id}</td>
                <td className="fw-bold">{user.name}</td>
                <td className="username-col">@{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className="website-link">
                    {user.website}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;