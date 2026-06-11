import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Button } from '../components/Button';
import MapPicker from '../components/MapPicker';
import {
  Search,
  TrendingUp,
  Target,
  BarChart3,
  MapPin,
  Filter,
  Layers,
  Sparkles,
  Building2,
  Phone,
  Globe,
} from 'lucide-react';

export default function Dashboard() {
  const [location, setLocation] = useState({ lat: -23.5505, lng: -46.6333 });
  const [radius, setRadius] = useState(5000);
  const [category, setCategory] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const { data: leads, isLoading: leadsLoading } = useQuery({
    queryKey: ['leads'],
    queryFn: () => api.get('/leads').then((res) => res.data.data),
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    try {
      const response = await api.post('/search/search', { location, radius, category });
      setResults(Array.isArray(response.data) ? response.data : response.data?.results || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setSearching(false);
    }
  };

  const newLeadsCount = (leads || []).filter(
    (l: any) => l.status === 'new'
  ).length;

  const statCards = [
    {
      label: 'Total de Leads',
      value: leadsLoading ? '...' : (leads || []).length,
      icon: <Layers className="w-5 h-5" />,
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600',
      change: '+12%',
      changePositive: true,
    },
    {
      label: 'Leads Novos',
      value: leadsLoading ? '...' : newLeadsCount,
      icon: <Sparkles className="w-5 h-5" />,
      color: 'violet',
      gradient: 'from-violet-500 to-purple-600',
      change: '+8%',
      changePositive: true,
    },
    {
      label: 'Em Progresso',
      value: leadsLoading ? '...' : ((leads || []).filter((l: any) => l.status === 'contacted').length),
      icon: <Target className="w-5 h-5" />,
      color: 'amber',
      gradient: 'from-amber-500 to-orange-600',
      change: '+5%',
      changePositive: true,
    },
    {
      label: 'Taxa de Conversão',
      value: '5.2%',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'emerald',
      gradient: 'from-emerald-500 to-green-600',
      change: '+2%',
      changePositive: true,
    },
  ];

  const getScoreBadge = (score: number) => {
    if (score >= 70) return 'badge-success';
    if (score >= 40) return 'badge-warning';
    return 'badge-danger';
  };

  return (
    <div className="page-enter">
      {/* Page background */}
      <div className="bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in-down">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-surface-900">
                  Dashboard
                </h1>
                <p className="text-sm text-surface-500">
                  Visão geral dos seus leads e buscas
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {statCards.map((stat, i) => (
              <div
                key={i}
                className={`stat-card stat-card-${stat.color} stagger-${i + 1}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white shadow-md`}
                  >
                    {stat.icon}
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      stat.changePositive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-surface-900 mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-surface-500 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Search Section */}
          <div className="card-static p-6 sm:p-8 mb-8 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Search className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-surface-900">Nova Busca</h2>
                <p className="text-sm text-surface-500">
                  Encontre estabelecimentos sem presença digital
                </p>
              </div>
            </div>

            <form onSubmit={handleSearch} className="space-y-5">
              {/* Map Picker */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-surface-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  Selecione a Localização
                </label>
                <div className="rounded-xl overflow-hidden border border-surface-200 shadow-inner">
                  <MapPicker onSelect={setLocation} />
                </div>
              </div>

              {/* Radius & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-surface-700 mb-2">
                    <Target className="w-4 h-4 text-blue-500" />
                    Raio de Busca (metros)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={radius}
                      onChange={(e) => setRadius(Number(e.target.value))}
                      className="input-modern"
                      placeholder="5000"
                      min={500}
                      max={50000}
                      step={500}
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-surface-400">
                      m
                    </span>
                  </div>
                  {radius >= 20000 && (
                    <p className="text-xs text-amber-600 mt-1.5">
                      Raios muito grandes podem demorar mais na busca
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-surface-700 mb-2">
                    <Filter className="w-4 h-4 text-blue-500" />
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Ex: restaurante, bar, salão..."
                    className="input-modern"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex items-center justify-between pt-2">
                <p className="text-xs text-surface-400">
                  {results.length > 0
                    ? `${results.length} resultados encontrados`
                    : 'Defina os parâmetros e busque'}
                </p>
                <Button
                  type="submit"
                  loading={searching}
                  size="lg"
                  icon={<Search className="w-5 h-5" />}
                >
                  Buscar Estabelecimentos
                </Button>
              </div>
            </form>
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-violet-600" />
                </div>
                <h2 className="text-lg font-bold text-surface-900">
                  Resultados ({results.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {results.map((est, i) => (
                  <div
                    key={i}
                    className={`card p-5 stagger-${Math.min(i + 1, 6)}`}
                  >
                    {/* Score badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span className={getScoreBadge(est.aiScore)}>
                        Score: {est.aiScore}
                      </span>
                      {est.rating && (
                        <span className="text-xs text-surface-400 flex items-center gap-1">
                          ★ {est.rating}
                        </span>
                      )}
                    </div>

                    {/* Name */}
                    <h3 className="font-bold text-surface-900 text-lg mb-1.5 leading-tight">
                      {est.name}
                    </h3>

                    {/* Address */}
                    <p className="text-sm text-surface-500 mb-4 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{est.vicinity || est.address || 'Endereço não disponível'}</span>
                    </p>

                    {/* Quick actions */}
                    <div className="flex gap-2">
                      {est.website && (
                        <a
                          href={est.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-100 text-surface-600 text-xs font-medium hover:bg-surface-200 transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          Site
                        </a>
                      )}
                      {est.phone && (
                        <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-100 text-surface-600 text-xs font-medium">
                          <Phone className="w-3.5 h-3.5" />
                          {est.phone}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {results.length === 0 && !searching && (
            <div className="empty-state animate-fade-in">
              <Search className="empty-state-icon" />
              <h3 className="text-lg font-bold text-surface-600 mb-2">
                Nenhum resultado ainda
              </h3>
              <p className="text-surface-400 max-w-md">
                Selecione uma localização no mapa e clique em "Buscar Estabelecimentos"
                para encontrar leads qualificados.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}