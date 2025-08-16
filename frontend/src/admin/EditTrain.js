import React, { useEffect, useState } from "react";

export default function EditTrain() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        const res = await fetch("http://localhost:5000/trains"); // fetch all trains
        if (!res.ok) throw new Error("Failed to fetch trains");
        const data = await res.json();
        setTrains(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTrains();
  }, []);

  const handleCellChange = (id, field, value) => {
    // Update frontend state
    const updatedTrains = trains.map(train =>
      train._id === id ? { ...train, [field]: value } : train
    );
    setTrains(updatedTrains);
  };

  const handleUpdate = async (train) => {
    try {
      const res = await fetch(`http://localhost:5000/trains/${train._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(train)
      });
      if (!res.ok) throw new Error("Failed to update train");
      setSuccess(`Train ${train.trainNumber} updated successfully!`);
      setTimeout(() => setSuccess(""), 3000); // clear success message after 3s
    } catch (err) {
      console.error(err);
      setError("Failed to update train");
      setTimeout(() => setError(""), 3000);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading trains...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>Error: {error}</p>;

  return (
    <div style={{ maxWidth: "1000px", margin: "30px auto", overflowX: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Edit Trains Inline</h2>
      {success && <p style={{ color: "green", textAlign: "center" }}>{success}</p>}
      <table style={{ width: "100%", borderCollapse: "collapse", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
        <thead>
          <tr style={{ backgroundColor: "#1976d2", color: "white", textAlign: "left" }}>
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
          {trains.map(train => (
            <tr key={train._id} style={{ borderBottom: "1px solid #ccc" }}>
              {["trainNumber","trainName","source","destination","departureTime","arrivalTime","price","availableSeats"].map(field => (
                <td key={field} style={{ padding: "8px" }}>
                  <input
                    type={field === "price" || field === "availableSeats" ? "number" : "text"}
                    value={train[field]}
                    onChange={(e) => handleCellChange(train._id, field, e.target.value)}
                    style={{ width: "100%", border: "1px solid #ccc", borderRadius: "4px", padding: "4px" }}
                  />
                </td>
              ))}
              <td style={{ padding: "8px" }}>
                <button
                  onClick={() => handleUpdate(train)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#1976d2",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
