import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>Design by <span>Elaheh Abdi</span> © {new Date().getFullYear()}</p>
    </footer>
  );
}