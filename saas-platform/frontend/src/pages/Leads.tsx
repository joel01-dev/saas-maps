import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import {
  Users,
  MapPin,
  Phone,
  Globe,
  Mail,
  ArrowUpRight,
  Clock,
  Filter,
  Sparkles,
} from 'lucide-react';

const getScoreColor = (score: number) => {
  if (score >= 70) return 'badge-success';
  if (score >= 40) return 'badge-warning';
  return 'badge-danger';
};

const getScoreLabel = (score: number) => {
  if (score >= 70) return 'Alta Prioridade';
  if (score >= 40) return 'Média Prioridade';
  return 'Baixa Prioridade';
};

export default function Leads() {
  const {
    data: leads,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['leads'],
    queryFn: () => api.get('/leads').then((res) => res.data.data),
  });

  /* ===== LOADING STATE ===== */
  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-[#05080f] via-[#0a0e1a] to-[#0d1325] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl skeleton" />
              <div>
                <div className="h-8 w-48 skeleton mb-1" />
                <div className="h-4 w-64 skeleton" />
              </div>
            </div>
          </div>

          {/* Cards skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card-static p-5">
                <div className="flex justify-between mb-4">
                  <div className="h-5 w-20 skeleton" />
                  <div className="h-5 w-16 skeleton" />
                </div>
                <div className="h-6 w-48 skeleton mb-3" />
                <div className="h-4 w-36 skeleton mb-4" />
                <div className="h-4 w-full skeleton mb-2" />
                <div className="h-4 w-3/4 skeleton" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ===== ERROR STATE ===== */
  if (isError) {
    return (
      <div className="bg-gradient-to-br from-[#05080f] via-[#0a0e1a] to-[#0d1325] min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 rounded-2xl bg-red-500/15 flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-red-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">
            Erro ao carregar leads
          </h3>
          <p className="text-white/50 mb-4">
            Não foi possível carregar seus leads no momento.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl bg-blue-500 text-white font-semibold text-sm hover:bg-blue-600 transition-colors"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  /* ===== EMPTY STATE ===== */
  if (!leads || leads.length === 0) {
    return (
      <div className="bg-gradient-to-br from-[#05080f] via-[#0a0e1a] to-[#0d1325] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Leads Qualificados
                </h1>
                <p className="text-sm text-white/50">
                  Estabelecimentos prontos para contato
                </p>
              </div>
            </div>
          </div>

          <div className="empty-state animate-fade-in">
            <Users className="empty-state-icon" />
            <h3 className="text-lg font-bold text-white/70 mb-2">
              Nenhum lead encontrado
            </h3>
            <p className="text-white/40 max-w-md mb-6">
              Faça uma busca no Dashboard para encontrar estabelecimentos sem presença
              digital e gerar leads qualificados.
            </p>
            <a
              href="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 text-white font-semibold text-sm hover:bg-blue-600 transition-colors"
            >
              Ir para o Dashboard
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  /* ===== LOADED STATE ===== */
  return (
    <div className="page-enter bg-gradient-to-br from-[#05080f] via-[#0a0e1a] to-[#0d1325] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-down">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Leads Qualificados
              </h1>
              <p className="text-sm text-white/50">
                {leads.length} estabelecimento{leads.length !== 1 ? 's' : ''} pronto{leads.length !== 1 ? 's' : ''} para contato
              </p>
            </div>
          </div>
        </div>

        {/* Summary bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-sm text-white/50">
            <Filter className="w-4 h-4" />
            <span className="font-semibold text-white/80">Filtros rápidos:</span>
          </div>
          {['Todos', 'Alta Prioridade', 'Média Prioridade', 'Baixa Prioridade'].map(
            (filter, i) => (
              <button
                key={i}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  i === 0
                    ? 'bg-primary-500/15 text-primary-300 ring-1 ring-primary-500/30'
                    : 'text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                {filter}
              </button>
            )
          )}
        </div>

        {/* Leads grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {leads.map((lead: any, i: number) => {
            const est = lead.establishment || {};
            const score = lead.score ?? 0;

            return (
              <div key={lead.id || i} className={`card p-5 stagger-${Math.min(i + 1, 6)} group`}>
                {/* Header: Score + Status */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`${getScoreColor(score)} group-hover:scale-105 transition-transform`}>
                    Score: {score}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/40">
                    <Clock className="w-3 h-3" />
                    {lead.createdAt
                      ? new Date(lead.createdAt).toLocaleDateString('pt-BR')
                      : 'Recente'}
                  </span>
                </div>

                {/* Priority indicator */}
                <div className="mb-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      score >= 70
                        ? 'text-emerald-400'
                        : score >= 40
                        ? 'text-amber-400'
                        : 'text-red-400'
                    }`}
                  >
                    {getScoreLabel(score)}
                  </span>
                </div>

                {/* Name */}
                <h3 className="font-bold text-white text-lg mb-2 leading-tight group-hover:text-blue-400 transition-colors">
                  {est.name || 'Estabelecimento'}
                </h3>

                {/* Address */}
                <p className="text-sm text-white/50 mb-4 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-2">
                    {est.address || est.vicinity || 'Endereço não informado'}
                  </span>
                </p>

                {/* Contact info */}
                <div className="space-y-2 mb-4 p-3 rounded-xl bg-white/5 border border-white/10">
                  {est.phone && (
                    <div className="flex items-center gap-2 text-xs text-white/60">
                      <Phone className="w-3.5 h-3.5 text-white/40" />
                      <span>{est.phone}</span>
                    </div>
                  )}
                  {est.website && (
                    <div className="flex items-center gap-2 text-xs text-white/60">
                      <Globe className="w-3.5 h-3.5 text-white/40" />
                      <a
                        href={est.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 truncate"
                      >
                        {est.website}
                      </a>
                    </div>
                  )}
                  {est.email && (
                    <div className="flex items-center gap-2 text-xs text-white/60">
                      <Mail className="w-3.5 h-3.5 text-white/40" />
                      <span className="truncate">{est.email}</span>
                    </div>
                  )}
                  {!est.phone && !est.website && !est.email && (
                    <p className="text-xs text-white/40 italic">
                      Nenhuma informação de contato disponível
                    </p>
                  )}
                </div>

                {/* Missing digital presence indicators */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Sem Site', 'Sem Instagram', 'Sem Google Maps'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-red-500/15 text-red-400 text-[10px] font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action button */}
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
                  Ver Detalhes
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}