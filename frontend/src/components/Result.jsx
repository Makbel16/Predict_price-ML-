import React from 'react';

const Result = ({ price, error }) => {
  if (error) {
    return (
      <div style={styles.error}>
        <h3>❌ Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (price === null) return null;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🏠</div>
        <h3 style={styles.label}>Predicted Price</h3>
        <div style={styles.price}>{formattedPrice}</div>
        <p style={styles.note}>*Based on ML model prediction</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '500px',
    margin: '30px auto',
  },
  card: {
    backgroundColor: '#2ecc71',
    color: 'white',
    padding: '30px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    animation: 'fadeIn 0.5s ease-in',
  },
  icon: {
    fontSize: '50px',
    marginBottom: '10px',
  },
  label: {
    fontSize: '18px',
    marginBottom: '10px',
    opacity: 0.9,
  },
  price: {
    fontSize: '42px',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  note: {
    fontSize: '12px',
    opacity: 0.8,
    marginTop: '10px',
  },
  error: {
    maxWidth: '500px',
    margin: '30px auto',
    padding: '20px',
    backgroundColor: '#e74c3c',
    color: 'white',
    borderRadius: '10px',
    textAlign: 'center',
  },
};

export default Result;