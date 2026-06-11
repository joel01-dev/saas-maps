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
      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-soft" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md animate-scale-in">
        {/* Glass card */}
        <div className="glass-dark rounded-3xl p-8 shadow-2xl border border-white/10">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <LogIn className="w-7 h-7 text-white" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              {isLogin ? 'Bem-vindo de Volta' : 'Criar Nova Conta'}
            </h2>
            <p className="text-surface-400 text-sm">
              {isLogin
                ? 'Entre com suas credenciais para acessar o painel'
                : 'Preencha os dados abaixo para se cadastrar'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative animate-slide-down">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-surface-500 focus:outline-none focus:border-blue-400/50 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                placeholder="Seu email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-surface-500 focus:outline-none focus:border-blue-400/50 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                required
              />
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Sua senha"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-11 pr-12 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-surface-500 focus:outline-none focus:border-blue-400/50 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-500 hover:text-surface-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <Button
              type="submit"
              loading={loading}
              size="lg"
              variant="primary"
              className="w-full mt-2"
              icon={isLogin ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            >
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-surface-900 text-surface-500 text-xs">ou</span>
            </div>
          </div>

          {/* Toggle login/register */}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm text-surface-400 hover:text-white hover:bg-white/5 transition-all duration-200 group"
          >
            {isLogin ? (
              <>
                Não tem conta?{' '}
                <span className="text-blue-400 font-semibold group-hover:text-blue-300">
                  Cadastre-se
                </span>
                <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </>
            ) : (
              <>
                Já tem conta?{' '}
                <span className="text-blue-400 font-semibold group-hover:text-blue-300">
                  Faça login
                </span>
                <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>

        {/* Footer text */}
        <p className="text-center text-surface-600 text-xs mt-6">
          Ao continuar, você concorda com nossos{' '}
          <a href="#" className="text-blue-400 hover:text-blue-300">
            Termos de Uso
          </a>{' '}
          e{' '}
          <a href="#" className="text-blue-400 hover:text-blue-300">
            Política de Privacidade
          </a>
        </p>
      </div>
    </div>
  );
}