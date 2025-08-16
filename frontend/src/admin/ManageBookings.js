import React, { useEffect, useState } from 'react';

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const styles = {
    container: {
      maxWidth: "900px",
      margin: "40px auto",
      padding: "20px",
      borderRadius: "12px",
      background: "linear-gradient(135deg, #ffffff 0%, #f2f2f2 100%)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    heading: {
      textAlign: "center",
      marginBottom: "20px",
      color: "#333"
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "10px"
    },
    th: {
      background: "#4b6cb7",
      color: "white",
      padding: "12px",
      fontSize: "16px",
      textAlign: "left"
    },
    td: {
      padding: "12px",
      borderBottom: "1px solid #ddd",
      fontSize: "15px"
    },
    trHover: {
      backgroundColor: "#f9f9f9"
    },
    message: {
      textAlign: "center",
      color: "red",
      fontWeight: "bold"
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost:5000/bookings');
      if (!res.ok) throw new Error('Failed to fetch bookings');
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>All Bookings</h2>
      {message && <p style={styles.message}>{message}</p>}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Passenger</th>
            <th style={styles.th}>Train</th>
            <th style={styles.th}>Booking Date</th>
            <th style={styles.th}>Class</th>
            <th style={styles.th}>Contact</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td style={styles.td} colSpan="5" align="center">No bookings found</td>
            </tr>
          ) : (
            bookings.map(b => (
              <tr key={b.id} style={styles.trHover}>
                <td style={styles.td}>{b.passengerName}</td>
                <td style={styles.td}>{b.trainName} ({b.trainNumber})</td>
                <td style={styles.td}>{new Date(b.bookingDate).toLocaleDateString()}</td>
                <td style={styles.td}>{b.classType || 'N/A'}</td>
                <td style={styles.td}>{b.email} / {b.phone}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
