// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="text-center py-6 border-t border-slate-300 dark:border-slate-700">
      <p>
        &copy; {new Date().getFullYear()} Thota Lokesh | Made with React & ❤️
      </p>
    </footer>
  );
};

export default Footer;
