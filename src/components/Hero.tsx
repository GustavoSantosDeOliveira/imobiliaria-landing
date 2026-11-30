'use client';

import Link from 'next/link';
import { ArrowRight, Home, Shield, Clock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Hero() {
  const stats = [
    { icon: Home, value: '500+', label: 'Famílias atendidas' },
    { icon: Shield, value: '98%', label: 'Taxa de satisfação' },
    { icon: Clock, value: '24h', label: 'Agendamento online' },
    { icon: Users, value: '12+', label: 'Anos de mercado' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-neutral-50" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6" role="status" aria-live="polite">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Novo: Agendamento 100% online pelo WhatsApp
            </div>

            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 mb-6"
            >
              Encontre seu imóvel ideal com
              <span className="text-blue-600"> quem entende do mercado </span>
            </h1>

            <p className="text-lg sm:text-xl text-neutral-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Corretores especializados por bairro, zero burocracia e assessoria completa
              do agendamento às chaves na mão.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Link
                href="#agendar"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-lg bg-blue-600 px-8 py-4 text-lg font-medium text-white hover:bg-blue-700 transition-colors"
              >
                Agendar minha visita grátis
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="#imoveis"
                className="inline-flex items-center justify-center w-full sm:w-auto rounded-lg border border-neutral-300 bg-white px-8 py-4 text-lg font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                Ver imóveis em destaque
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm text-neutral-500">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <stat.icon className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  <span className="font-semibold text-neutral-900">{stat.value}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual / Illustration */}
          <div className="relative" aria-hidden="true">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Floating cards animation */}
              <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-40 h-40 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-neutral-200 animate-float">
                  <div className="text-3xl font-bold text-blue-600">R$ 1.2M</div>
                  <div className="text-sm text-neutral-600">Vila Madalena • 3 quartos</div>
                </div>
                <div className="absolute top-20 right-10 w-40 h-40 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-neutral-200 animate-float delay-1000">
                  <div className="text-3xl font-bold text-blue-600">R$ 2.8M</div>
                  <div className="text-sm text-neutral-600">Alphaville • 4 suítes</div>
                </div>
                <div className="absolute bottom-10 left-20 w-40 h-40 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-neutral-200 animate-float delay-2000">
                  <div className="text-3xl font-bold text-blue-600">R$ 3.5M</div>
                  <div className="text-sm text-neutral-600">Moema • Cobertura duplex</div>
                </div>
              </div>

              {/* Central illustration placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 opacity-30 blur-3xl" />
              </div>

              {/* House icon */}
              <Home className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-32 w-32 text-blue-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}