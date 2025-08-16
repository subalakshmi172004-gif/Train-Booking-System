import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./search.css";

function Search() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!source || !destination) {
      alert("Please enter both source and destination");
      return;
    }

    setLoading(true);
    setError("");
    setTrains([]);

    try {
      // ✅ Call the correct search API
      const res = await fetch(
        `http://localhost:5000/trains/search?source=${source}&destination=${destination}`
      );

      if (!res.ok) {
        if (res.status === 404) {
          setError("No trains available for this route.");
          setTrains([]);
          setLoading(false);
          return;
        } else {
          throw new Error("Failed to fetch trains");
        }
      }

      const data = await res.json();
      setTrains(data);

    } catch (err) {
      console.error(err);
      setError("Error fetching trains. Please check your backend.");
    }

    setLoading(false);
  };

  const handleTrainClick = (train) => {
    localStorage.setItem("selectedTrain", JSON.stringify(train));
    navigate("/login", { state: { selectedTrain: train } });
  };

  return (
    <div className="search-container">
      <h1>🔍 Search Trains</h1>

      <input
        type="text"
        placeholder="Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      />
      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {trains.map((train, index) => (
        <div
          key={index}
          onClick={() => handleTrainClick(train)}
          style={{
            border: "1px solid #4e939dff",
            borderRadius: "8px",
            padding: "15px",
            margin: "15px 0",
            background: "#27c4aaff",
            cursor: "pointer",
          }}
          title="Click to login and book"
        >
          <h3>
            🚆 {train.trainNumber} - {train.trainName}
          </h3>
          <p>
            <b>From:</b> {train.source} &nbsp; | &nbsp;
            <b>To:</b> {train.destination}
          </p>
          <p>
            <b>Departure:</b> {train.departureTime} &nbsp; | &nbsp;
            <b>Arrival:</b> {train.arrivalTime}
          </p>
          <p>
            <b>Seats Available:</b> {train.availableSeats}
          </p>
          <p>
            <b>Price:</b> ₹{train.price}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Search;
