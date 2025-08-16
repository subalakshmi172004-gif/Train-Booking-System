import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Booking() {
  const train = JSON.parse(localStorage.getItem("selectedTrain"));
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [passengerName, setPassengerName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [classType, setClassType] = useState("Sleeper");
  const [error, setError] = useState("");

  if (!train) return <h2>No train selected.</h2>;

  const handleConfirm = async (e) => {
    e.preventDefault();
    setError("");

    if (!passengerName || !email || !phone || !dob || !bookingDate) {
      setError("Please fill all passenger details including DOB and booking date.");
      return;
    }

    const bookingDetails = {
      passengerName,
      email,
      phone,
      dob,
      bookingDate,
      classType,
      trainName: train.trainName,
      trainNumber: train.trainNumber,
      source: train.source,
      destination: train.destination,
      departureTime: train.departureTime,
      arrivalTime: train.arrivalTime,
      price: train.price,
    };

    try {
      const res = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingDetails),
      });

      if (!res.ok) {
        throw new Error("Failed to save booking");
      }

      // Save to localStorage for payment page
      localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));
      localStorage.setItem("user", JSON.stringify({ name: passengerName, email }));

      navigate("/payment"); // Only navigate if booking saved successfully
    } catch (err) {
      console.error(err);
      setError("Error saving booking to database");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>Booking Page</h1>

      <div style={{ background: "#f4f4f4", padding: 15, borderRadius: 8, marginBottom: 20 }}>
        <h3>Train Details</h3>
        <p><strong>{train.trainName} ({train.trainNumber})</strong></p>
        <p>From: {train.source} &nbsp; | &nbsp; To: {train.destination}</p>
        <p>Departure: {train.departureTime} &nbsp; | &nbsp; Arrival: {train.arrivalTime}</p>
        <p>Price: ₹{train.price}</p>
        <p>Available Seats: {train.availableSeats}</p>
      </div>

      <h3>Passenger Details</h3>
      <form onSubmit={handleConfirm} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input type="text" placeholder="Passenger Name" value={passengerName} onChange={(e) => setPassengerName(e.target.value)} style={{ padding: 10 }} required />
        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10 }} required />
        <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: 10 }} required />

        <label><strong>Date of Birth</strong></label>
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} style={{ padding: 10 }} required />

        <label><strong>Booking Date</strong></label>
        <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} style={{ padding: 10 }} required />

        <label><strong>Class Type</strong></label>
        <select value={classType} onChange={(e) => setClassType(e.target.value)} style={{ padding: 10 }}>
          <option value="Sleeper">Sleeper</option>
          <option value="AC 3 Tier">AC 3 Tier</option>
          <option value="AC 2 Tier">AC 2 Tier</option>
          <option value="First Class">First Class</option>
          <option value="AC First Class">AC First Class</option>
        </select>

        <button type="submit" style={{ padding: 12, backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer", borderRadius: 4 }}>
          Confirm Booking
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: 15 }}>{error}</p>}
    </div>
  );
}
