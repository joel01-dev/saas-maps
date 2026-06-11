import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../stores/useAuth';
import { Button } from '../components/Button';
import { Mail, Lock, User, LogIn, UserPlus, Eye, EyeOff, ArrowRight, MapPin } from 'lucide-react';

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
    <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in"
      style={{
        background: 'linear-gradient(135deg, #05080f 0%, #0a0e1a 40%, #0d1325 70%, #05080f 100%)'
      }}>
      {/* Card */}
      <div className="relative z-10 w-full max-w-sm animate-scale-in">
        {/* Glass card */}
        <div className="rounded-2xl p-8 shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.06)'
          }}>
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 8px 24px rgba(59,130,246,0.2)'
                }}>
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-xl font-bold tracking-tight"
                  style={{
                    background: 'linear-gradient(135deg, #f0f4ff, #a5b4fc, #e0e7ff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.03em'
                  }}>
                  SaaS Maps
                </span>
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/25">
                  Intelligence
                </span>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-7">
            <h2 className="text-lg font-semibold text-white mb-1">
              {isLogin ? 'Bem-vindo de volta' : 'Criar conta'}
            </h2>
            <p className="text-white/30 text-sm">
              {isLogin
                ? 'Entre com seu email e senha'
                : 'Preencha os dados para se cadastrar'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {!isLogin && (
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                  <User className="w-3.5 h-3.5" />
                </div>
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-white placeholder-white/20"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    outline: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.background = 'rgba(255,255,255,0.06)' }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-white placeholder-white/20"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  outline: 'none',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.background = 'rgba(255,255,255,0.06)' }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                required
              />
            </div>

            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                <Lock className="w-3.5 h-3.5" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Senha"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-9 pr-10 py-2.5 rounded-lg text-sm text-white placeholder-white/20"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  outline: 'none',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.background = 'rgba(255,255,255,0.06)' }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/50 transition-colors"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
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
              <div className="w-full" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 text-white/20 text-xs" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}>ou</span>
            </div>
          </div>

          {/* Toggle login/register */}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm text-white/30 hover:text-white/60 hover:bg-white/[0.02] transition-all duration-200 group"
          >
            {isLogin ? (
              <>
                Não tem conta?
                <span className="text-white/50 font-medium group-hover:text-white/80">
                  Cadastre-se
                </span>
                <ArrowRight className="w-3 h-3 text-white/30 group-hover:translate-x-0.5 transition-transform" />
              </>
            ) : (
              <>
                Já tem conta?
                <span className="text-white/50 font-medium group-hover:text-white/80">
                  Faça login
                </span>
                <ArrowRight className="w-3 h-3 text-white/30 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </div>

        {/* Footer text */}
        <p className="text-center text-white/15 text-xs mt-5">
          Ao continuar, você concorda com nossos{' '}
          <a href="#" className="text-white/25 hover:text-white/40 transition-colors">
            Termos
          </a>{' '}
          e{' '}
          <a href="#" className="text-white/25 hover:text-white/40 transition-colors">
            Privacidade
          </a>
        </p>
      </div>
    </div>
  );
}