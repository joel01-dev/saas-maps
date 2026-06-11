import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export default function Leads() {
  const { data: leads, isLoading } = useQuery({
    queryKey: ['leads'],
    queryFn: () => api.get('/leads').then(res => res.data.data)
  });
  
  if (isLoading) return <div className="container py-8">Carregando...</div>;
  
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Leads Qualificados</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(leads || []).map((lead: any) => (
          <div key={lead.id} className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-bold text-lg mb-2">{lead.establishment?.name || 'Estabelecimento'}</h3>
            <p className="text-gray-600 text-sm mb-3">{lead.establishment?.address || ''}</p>
            <span className="text-xs px-2 py-1 bg-red-100 text-red-800 rounded-full">
              Score: {lead.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}