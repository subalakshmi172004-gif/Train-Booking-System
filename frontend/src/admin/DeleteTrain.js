import React, { useEffect, useState } from "react";

export default function DeleteTrain() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/trains/all")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch trains");
        return res.json();
      })
      .then(data => { setTrains(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/trains/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error("Failed to delete train");
        return res.json();
      })
      .then(() => { setTrains(trains.filter(train => train._id !== id)); })
      .catch(err => setError(err.message));
  };

  if (loading) return <p style={{textAlign: "center"}}>Loading trains...</p>;
  if (error) return <p style={{color:"red", textAlign: "center"}}>Error: {error}</p>;

  return (
    <div style={{ 
      maxWidth: "1000px", 
      margin: "30px auto", 
      padding: "20px", 
      fontFamily: "Arial, sans-serif",
      backgroundImage: `url(/mnt/data/065ffe19-ac9d-47dd-b11f-9051675fb136.png)`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      borderRadius: "10px",
      overflowX: "auto",
      padding: "20px"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "white", textShadow: "1px 1px 4px black" }}>Delete Trains</h2>
      
      {trains.length === 0 ? (
        <p style={{ textAlign: "center", color: "white", textShadow: "1px 1px 4px black" }}>No trains available</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", boxShadow: "0 2px 8px rgba(0,0,0,0.3)", backgroundColor: "rgba(0, 0, 0, 0.6)", color: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "rgba(25, 118, 210, 0.9)", textAlign: "left" }}>
              <th style={{ padding: "10px" }}>Train No</th>
              <th>Name</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Price</th>
              <th>Seats</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {trains.map((train, index) => (
              <tr key={train._id} style={{ backgroundColor: index % 2 === 0 ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.2)" }}>
                <td style={{ padding: "10px" }}>{train.trainNumber}</td>
                <td>{train.trainName}</td>
                <td>{train.source}</td>
                <td>{train.destination}</td>
                <td>{train.departureTime}</td>
                <td>{train.arrivalTime}</td>
                <td>{train.price}</td>
                <td>{train.availableSeats}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(train._id)} 
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#d32f2f",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      transition: "background-color 0.3s"
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = "#b71c1c"}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = "#d32f2f"}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
