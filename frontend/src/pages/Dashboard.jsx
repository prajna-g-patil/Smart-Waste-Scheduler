import React, { useEffect, useState } from 'react';
import api from '../lib/api';
import BinCard from '../components/BinCard';

export default function Dashboard(){
  const [bins, setBins] = useState([]);
  useEffect(()=> {
    api.get('/bins').then(res => setBins(res.data)).catch(console.error);
  }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {bins.map(b => <BinCard key={b._id} bin={b} />)}
      </div>
    </div>
  );
}
