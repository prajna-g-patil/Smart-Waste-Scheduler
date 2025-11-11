import React from 'react';
import { Link } from 'react-router-dom';
export default function Header(){
  return (
    <header className="bg-white shadow p-4">
      <div className="max-w-6xl mx-auto flex gap-4 items-center">
        <h1 className="text-lg font-semibold">Waste-Genie</h1>
        <nav className="flex gap-2">
          <Link to="/">Dashboard</Link>
          <Link to="/map">Map</Link>
          <Link to="/devices">Devices</Link>
        </nav>
      </div>
    </header>
  );
}
