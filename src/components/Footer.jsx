import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          🕌 Jadwal Sholat App • Data dari{' '}
          <a 
            href="https://myquran.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            myquran.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;