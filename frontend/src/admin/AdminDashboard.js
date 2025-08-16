import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Admin Dashboard</h1>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        
        {/* Add Train */}
        <Link 
          to="/admin/add-train" 
          style={linkStyle('#007bff')}
        >
          ➕ Add New Train
        </Link>

        {/* Edit Train */}
        <Link 
          to="/admin/edit-train" 
          style={linkStyle('#ffc107')}
        >
          ✏️ Edit Train
        </Link>

        {/* Delete Train */}
        <Link 
          to="/admin/delete-train" 
          style={linkStyle('#dc3545')}
        >
          🗑️ Delete Train
        </Link>

        {/* Manage Bookings */}
        <Link 
          to="/admin/manage-bookings" 
          style={linkStyle('#28a745')}
        >
          📋 Manage Bookings
        </Link>

      </nav>
    </div>
  );
}

// Style function for buttons
const linkStyle = (bgColor) => ({
  padding: 10,
  backgroundColor: bgColor,
  color: 'white',
  textDecoration: 'none',
  borderRadius: 4,
  fontWeight: 'bold',
  display: 'block',
  textAlign: 'center'
});
