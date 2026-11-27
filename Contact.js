
import React from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div style={styles.container}>
      <h1>Contact Us</h1>

      <input placeholder="Your Name" style={styles.input} />
      <input placeholder="Your Email" style={styles.input} />

      <button style={styles.button}>Submit</button>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: 'pink',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px'
  },

  input: {
    padding: '12px',
    width: '250px',
    border: '1px solid gray',
    borderRadius: '5px'
  },

  button: {
    padding: '10px 30px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    cursor: 'pointer'
  }
};
