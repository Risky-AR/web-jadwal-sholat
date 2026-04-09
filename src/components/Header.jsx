import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="gradient-bg text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition backdrop-blur-sm">
            <span className="text-xl">🕌</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Jadwal Sholat</h1>
        </Link>
      </div>
    </header>
  );
};

export default Header;