import React from "react";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import BookingPage from "./pages/Booking";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./admin/AdminDashboard";
import AddTrain from "./admin/AddTrain";
import ManageBookings from "./admin/ManageBookings";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/search", element: <SearchResults /> },
  { path: "/booking/:trainId", element: <BookingPage /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/admin", element: <AdminDashboard /> },
  { path: "/admin/add-train", element: <AddTrain /> },
  { path: "/admin/manage-bookings", element: <ManageBookings /> },
];

export default routes;
