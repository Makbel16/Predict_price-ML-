import React, { useState } from 'react';

const Form = ({ onPredict, loading }) => {
  const [formData, setFormData] = useState({
    sqft: '',
    bedrooms: '',
    age: '',
    location: '1'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict({
      sqft: parseFloat(formData.sqft),
      bedrooms: parseInt(formData.bedrooms),
      age: parseInt(formData.age),
      location: parseInt(formData.location)
    });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.title}>🏠 House Price Predictor</h2>
      
      <div style={styles.inputGroup}>
        <label style={styles.label}>Square Feet:</label>
        <input
          type="number"
          name="sqft"
          value={formData.sqft}
          onChange={handleChange}
          required
          placeholder="e.g., 2000"
          style={styles.input}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Bedrooms:</label>
        <input
          type="number"
          name="bedrooms"
          value={formData.bedrooms}
          onChange={handleChange}
          required
          placeholder="e.g., 3"
          min="1"
          max="5"
          style={styles.input}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>House Age (years):</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          placeholder="e.g., 10"
          min="0"
          style={styles.input}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Location:</label>
        <select
          name="location"
          value={formData.location}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="0">🏙️ City Center</option>
          <option value="1">🏡 Suburb</option>
          <option value="2">🌾 Rural</option>
        </select>
      </div>

      <button type="submit" disabled={loading} style={styles.button}>
        {loading ? '🔮 Predicting...' : '💰 Predict Price'}
      </button>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '30px',
    backgroundColor: '#ffffff',
    borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  title: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '30px',
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#34495e',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.3s',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    marginTop: '10px',
  },
};

export default Form;