import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Button } from './Button';
import MapPicker from './MapPicker';

export default function SearchForm() {
  const [location, setLocation] = useState({ lat: -23.5505, lng: -46.6333 });
  const [radius, setRadius] = useState(5000);
  const [category, setCategory] = useState('');
  const [results, setResults] = useState<any[]>([]);
  
  const mutation = useMutation({
    mutationFn: (data: any) => api.post('/search/search', data).then(res => res.data),
    onSuccess: setResults
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ location, radius, category });
  };
  
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold mb-4">Nova Busca</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Buscando...' : 'Buscar Estabelecimentos'}
          </Button>
        </form>
      </div>
      
      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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