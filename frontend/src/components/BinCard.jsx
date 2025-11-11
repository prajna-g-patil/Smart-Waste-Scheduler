import React from 'react';
export default function BinCard({ bin }) {
  const lvl = Math.round(bin.fillLevel || 0);
  const color = lvl > 80 ? 'bg-red-500' : lvl > 50 ? 'bg-yellow-400' : 'bg-green-400';
  return (
    <div className="p-4 rounded shadow bg-white">
      <div className="flex justify-between">
        <div>
          <h3 className="font-semibold">Device: {bin.deviceId}</h3>
          <p className="text-sm text-gray-600">Last seen: {new Date(bin.lastSeen).toLocaleString()}</p>
        </div>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white ${color}`}>
          {lvl}%
        </div>
      </div>
    </div>
  );
}
