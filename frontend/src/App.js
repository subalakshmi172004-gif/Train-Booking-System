import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Payment from "./pages/Payment"; 
import Confirm from "./pages/Confirm";
import AdminDashboard from './admin/AdminDashboard';
import AddTrain from './admin/AddTrain';
import ManageBookings from './admin/ManageBookings';
import AdminLogin from "./admin/AdminLogin";
import EditTrain from "./admin/EditTrain";      // ✅ Import added
import DeleteTrain from "./admin/DeleteTrain";



function App() {
  return (
    <Router>
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>🚆 Train Booking</h2>
        <div>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/search" style={styles.link}>Search</Link>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/login" style={styles.link}>Login</Link>
          <Link to="/signup" style={styles.link}>Signup</Link>
        </div>
      </nav>

      <div style={styles.container}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/Payment" element={<Payment />} />
          <Route path="/Confirm" element={<Confirm />} /> 
          <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-train" element={<AddTrain />} />
        <Route path="/admin/manage-bookings" element={<ManageBookings />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/admin/edit-train" element={<EditTrain />} />       {/* ✅ Added */}
          <Route path="/admin/delete-train" element={<DeleteTrain />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#34495e",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    color: "#fff",
    margin: 0,
  },
  link: {
    color: "#ecf0f1",
    marginLeft: "15px",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "color 0.3s",
  },
  container: {
    padding: "20px",
  },
};

export default App;
