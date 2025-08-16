import React, { useState } from "react";

export default function AddTrain() {
  const [trainName, setTrainName] = useState("");
  const [trainNumber, setTrainNumber] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [price, setPrice] = useState("");
  const [seats, setSeats] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newTrain = {
      trainName,
      trainNumber,
      source,
      destination,
      departureTime,
      arrivalTime,
      price: parseFloat(price),
      availableSeats: parseInt(seats),
    };

    try {
      const res = await fetch("http://localhost:5000/trains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTrain),
      });

      if (res.ok) {
        setMessage("✅ Train added successfully!");
        setTrainName("");
        setTrainNumber("");
        setSource("");
        setDestination("");
        setDepartureTime("");
        setArrivalTime("");
        setPrice("");
        setSeats("");
      } else {
        setMessage("❌ Failed to add train.");
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("❌ Server error.");
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
        🚆 Add Train
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input type="text" placeholder="Train Name" value={trainName} onChange={(e) => setTrainName(e.target.value)} required style={inputStyle} />
        <input type="text" placeholder="Train Number" value={trainNumber} onChange={(e) => setTrainNumber(e.target.value)} required style={inputStyle} />
        <input type="text" placeholder="Source" value={source} onChange={(e) => setSource(e.target.value)} required style={inputStyle} />
        <input type="text" placeholder="Destination" value={destination} onChange={(e) => setDestination(e.target.value)} required style={inputStyle} />
        <label style={labelStyle}>Departure Time</label>
        <input type="time" value={departureTime} onChange={(e) => setDepartureTime(e.target.value)} required style={inputStyle} />
        <label style={labelStyle}>Arrival Time</label>
        <input type="time" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} required style={inputStyle} />
        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required style={inputStyle} />
        <input type="number" placeholder="Seats" value={seats} onChange={(e) => setSeats(e.target.value)} required style={inputStyle} />

        <button
          type="submit"
          style={{
            background: "#4CAF50",
            color: "#fff",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          ➕ Add Train
        </button>
      </form>

      {message && (
        <p style={{ textAlign: "center", marginTop: "15px", color: message.includes("✅") ? "green" : "red" }}>
          {message}
        </p>
      )}
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const labelStyle = {
  fontSize: "14px",
  color: "#555",
  marginTop: "5px",
};
