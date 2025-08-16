import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      fetch(`http://localhost:5000/bookings?email=${storedUser.email}`)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch bookings");
          return res.json();
        })
        .then((data) => setBookings(data))
        .catch((err) => setMessage(err.message));
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();   // clear user session
    setUser(null);          // remove user from state
    setBookings([]);        // clear bookings
    setMessage("You have logged out."); // show message
  };

  if (!user) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        {message || "Please login to view dashboard"}
      </h2>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🚆 User Dashboard</h1>
      <hr style={styles.separator} />

      <div style={styles.card}>
        <h2 style={styles.subheading}>User Details</h2>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <button style={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div style={styles.card}>
        <h2 style={styles.subheading}>My Bookings</h2>
        {message && <p style={styles.error}>{message}</p>}
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Train</th>
                <th style={styles.th}>Train Number</th>
                <th style={styles.th}>Booking Date</th>
                <th style={styles.th}>Class</th>
                <th style={styles.th}>Contact</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td style={styles.td}>{b.trainName}</td>
                  <td style={styles.td}>{b.trainNumber}</td>
                  <td style={styles.td}>{new Date(b.bookingDate).toLocaleDateString()}</td>
                  <td style={styles.td}>{b.classType}</td>
                  <td style={styles.td}>{b.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "auto",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#2c3e50",
  },
  subheading: {
    color: "#34495e",
    marginBottom: "10px",
  },
  separator: {
    margin: "15px 0",
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "8px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "1px solid #ddd",
  },
  th: {
    backgroundColor: "#2d8f82",
    color: "#fff",
    padding: "10px",
    textAlign: "left",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  error: {
    color: "red",
  },
  logoutButton: {
    padding: "10px 20px",
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default Dashboard;
