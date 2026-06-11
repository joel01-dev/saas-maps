import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../stores/useAuth';
import { Button } from '../components/Button';
import { Mail, Lock, User, LogIn, UserPlus, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const authLogin = useAuth((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post(isLogin ? '/auth/login' : '/auth/register', formData);
      authLogin(response.data.token, response.data.user);
      navigate('/dashboard');
    } catch (error: any) {
      alert(error.response?.data?.error || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg min-h-screen flex items-center justify-center p-4 animate-fade-in">
      {/* Card */}
      <div className="relative z-10 w-full max-w-sm animate-scale-in">
        {/* Glass card */}
        <div className="glass-dark rounded-2xl p-8 shadow-2xl border border-white/10">
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-zinc-600 to-zinc-700 flex items-center justify-center shadow-lg ring-2 ring-white/10">
              <User className="w-8 h-8 text-zinc-300" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-7">
            <h2 className="text-xl font-semibold text-white mb-1">
              {isLogin ? 'Bem-vindo de Volta' : 'Criar Conta'}
            </h2>
            <p className="text-zinc-500 text-sm">
              {isLogin
                ? 'Entre com seu email e senha'
                : 'Preencha os dados para se cadastrar'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {!isLogin && (
              <div className="relative animate-slide-down">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-zinc-500/50 focus:ring-1 focus:ring-zinc-500/20 transition-all duration-200"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-zinc-500/50 focus:ring-1 focus:ring-zinc-500/20 transition-all duration-200"
                required
              />
            </div>

            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Senha"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-zinc-500/50 focus:ring-1 focus:ring-zinc-500/20 transition-all duration-200"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <Button
              type="submit"
              loading={loading}
              size="md"
              variant="primary"
              className="w-full mt-1"
              icon={isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            >
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-[#0d1325] text-zinc-600 text-xs">ou</span>
            </div>
          </div>

          {/* Toggle login/register */}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-all duration-200 group"
          >
            {isLogin ? (
              <>
                Não tem conta?
                <span className="text-zinc-300 font-medium group-hover:text-white">
                  Cadastre-se
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:translate-x-0.5 transition-transform" />
              </>
            ) : (
              <>
                Já tem conta?
                <span className="text-zinc-300 font-medium group-hover:text-white">
                  Faça login
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </div>

        {/* Footer text */}
        <p className="text-center text-zinc-600 text-xs mt-5">
          Ao continuar, você concorda com nossos{' '}
          <a href="#" className="text-zinc-400 hover:text-zinc-200 transition-colors">
            Termos
          </a>{' '}
          e{' '}
          <a href="#" className="text-zinc-400 hover:text-zinc-200 transition-colors">
            Privacidade
          </a>
        </p>
      </div>
    </div>
  );
}