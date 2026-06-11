import React from 'react';
import { MapPin, Users, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <div className="container py-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Descubra Estabelecimentos sem Presença Digital
          </h1>
          <p className="text-xl mb-8 max-w-2xl">
            Identifique e capacite negócios que precisam de sua ajuda para entrar no mundo digital.
          </p>
          <a 
            href="/dashboard" 
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Começar Agora
          </a>
        </div>
      </section>
      
      <section className="container py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Busca por Localização</h3>
            <p className="text-gray-600">Encontre estabelecimentos próximos a você</p>
          </div>
          <div className="text-center p-6">
            <BarChart3 className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Verificação Inteligente</h3>
            <p className="text-gray-600">IA analisa sites e redes sociais</p>
          </div>
          <div className="text-center p-6">
            <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Leads Qualificados</h3>
            <p className="text-gray-600">Resultados filtrados para alta conversão</p>
          </div>
        </div>
      </section>
    </div>
  );
}