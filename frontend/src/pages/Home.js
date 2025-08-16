import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const goToSearch = () => {
    navigate('/search');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to Train Booking</h1>
      <p style={styles.subtitle}>Find and book your train tickets easily.</p>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button style={styles.button} onClick={goToSearch}>Search Trains</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '100px'
  },
  title: {
    fontSize: '3rem',
    color: '#070a0aff'
  },
  subtitle: {
    fontSize: '1.5rem',
    margin: '20px 0',
    color: '#0f1314ff'
  },
  button: {
    padding: '12px 25px',
    fontSize: '18px',
    backgroundColor: '#2217bbff',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  }
};

export default Home;
