import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Contact from './Contact';

function Home() {
  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Welcome to My App!</h1>
      <p style={styles.description}>
        We are happy to have you here. Contact us if you have any questions.
      </p>
      <Link to="/contact" style={styles.button}>
        Contact Us
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export const styles = {
  container: {
    minHeight: '100vh',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
  },
  heading: {
    fontSize: 28,
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    marginBottom: 25,
  },
  button: {
    display: 'inline-block',
    padding: '10px 18px',
    borderRadius: 6,
    backgroundColor: '#2563eb',
    color: 'white',
    textDecoration: 'none',
  },
    container: {
    backgroundColor: 'pink',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px'
  }
};
