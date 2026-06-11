import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Button } from '../components/Button';
import MapPicker from '../components/MapPicker';

export default function Dashboard() {
  const [location, setLocation] = useState({ lat: -23.5505, lng: -46.6333 });
  const [radius, setRadius] = useState(5000);
  const [category, setCategory] = useState('');
  const [results, setResults] = useState<any[]>([]);
  
  const { data: leads } = useQuery({
    queryKey: ['leads'],
    queryFn: () => api.get('/leads').then(res => res.data.data)
  });
  
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await api.post('/search/search', { location, radius, category });
    setResults(response.data);
  };
  
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-600">Total de Leads</h3>
          <p className="text-2xl font-bold">{leads?.length || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-600">Leads Novos</h3>
          <p className="text-2xl font-bold">{(leads || []).filter((l: any) => l.status === 'new').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-600">Taxa de Conversão</h3>
          <p className="text-2xl font-bold">5%</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 className="text-xl font-bold mb-4">Nova Busca</h2>
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Localização</label>
            <MapPicker onSelect={setLocation} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Raio (metros)</label>
              <input
                type="number"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Categoria</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="restaurante, bar..."
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          </div>
          <Button type="submit">Buscar Estabelecimentos</Button>
        </form>
      </div>
      
      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((est, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-bold text-lg mb-2">{est.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{est.vicinity}</p>
              <span className={`text-xs px-2 py-1 rounded-full ${
                est.aiScore < 30 ? 'bg-red-100 text-red-800' :
                est.aiScore < 70 ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                Score: {est.aiScore}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}