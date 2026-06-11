import React from 'react';
import { MapPin, BarChart3, Users, Search, Bot, TrendingUp, ArrowRight, Star, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-enter">
      {/* ===== HERO ===== */}
      <section className="hero-pattern relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Floating orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/10 text-white/80 text-sm mb-8 animate-fade-in-down">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Plataforma de Inteligência Comercial</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 animate-fade-in-up">
              Descubra Estabelecimentos
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400">
                sem Presença Digital
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 animate-fade-in-up animate-delay-200">
              Identifique e capacite negócios que precisam de sua ajuda para entrar no mundo
              digital. Use IA avançada para encontrar leads qualificados perto de você.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
              <Link
                to="/dashboard"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-lg shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 active:scale-[0.98]"
              >
                Começar Agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Fazer Login
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap gap-6 text-white/50 text-sm animate-fade-in-up animate-delay-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Dados seguros e criptografados</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>+10.000 estabelecimentos analisados</span>
              </div>
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4" />
                <span>IA de última geração</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* ===== FEATURES ===== */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-surface-900 mb-4">
              Como Funciona
            </h2>
            <p className="text-lg text-surface-500 max-w-2xl mx-auto">
              Três etapas simples para encontrar e converter leads de alto valor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-8 h-8" />,
                title: 'Busca por Localização',
                description:
                  'Escolha uma região no mapa e nossa plataforma varre automaticamente todos os estabelecimentos comerciais da área.',
                color: 'blue',
                gradient: 'from-blue-500 to-cyan-500',
                bg: 'bg-blue-50',
                text: 'text-blue-600',
              },
              {
                icon: <Bot className="w-8 h-8" />,
                title: 'Verificação Inteligente',
                description:
                  'Nossa IA analisa sites, redes sociais e presença digital de cada estabelecimento encontrado.',
                color: 'violet',
                gradient: 'from-violet-500 to-purple-500',
                bg: 'bg-violet-50',
                text: 'text-violet-600',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Leads Qualificados',
                description:
                  'Receba uma lista priorizada de negócios que mais precisam de presença digital, prontos para contato.',
                color: 'emerald',
                gradient: 'from-emerald-500 to-green-500',
                bg: 'bg-emerald-50',
                text: 'text-emerald-600',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`card p-8 text-center group stagger-${i + 1}`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-surface-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-surface-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '10K+', label: 'Estabelecimentos Analisados', color: 'blue' },
              { value: '85%', label: 'Taxa de Conversão Média', color: 'violet' },
              { value: '50+', label: 'Cidades Cobertas', color: 'emerald' },
              { value: '24h', label: 'Suporte Dedicado', color: 'amber' },
            ].map((stat, i) => (
              <div key={i} className={`stat-card stat-card-${stat.color} text-center stagger-${i + 1}`}>
                <div className="text-3xl font-extrabold text-surface-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-surface-500 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS / SOCIAL PROOF ===== */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-surface-900 mb-4">
              O Que Nossos Clientes Dizem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  'Encontrei 30 leads qualificados em uma única tarde. Minha agência cresceu 200% em 3 meses.',
                author: 'Ana Silva',
                role: 'CEO - Agência Digital Criativa',
                rating: 5,
              },
              {
                quote:
                  'A IA de verificação é impressionante. Economiza horas de pesquisa manual e entrega resultados precisos.',
                author: 'Carlos Mendes',
                role: 'Consultor de Marketing',
                rating: 5,
              },
              {
                quote:
                  'Finalmente uma ferramenta que entende o que nós, profissionais de marketing digital, realmente precisamos.',
                author: 'Patrícia Costa',
                role: 'Especialista em SEO',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className={`card p-8 stagger-${i + 1}`}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-surface-600 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-bold text-surface-900">{testimonial.author}</p>
                  <p className="text-sm text-surface-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 animated-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Pronto para Encontrar Seus Próximos Clientes?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Junte-se a centenas de profissionais que já estão usando o SaaS Maps para
            expandir seus negócios.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-white text-blue-600 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Criar Conta Gratuita
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="mt-4 text-sm text-white/60">
            Sem compromisso. Cancele quando quiser.
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-surface-900 text-surface-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              <span className="text-white font-bold">SaaS Maps</span>
            </div>
            <p className="text-sm">
              © {new Date().getFullYear()} SaaS Maps. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}