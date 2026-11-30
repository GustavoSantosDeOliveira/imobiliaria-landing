'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Shield, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AppointmentForm } from '@/components/AppointmentForm';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';

const benefits = [
  'Agendamento em 30 segundos',
  'Sem compromisso de compra',
  'Corretor especialista do bairro',
  'Simulação de financiamento na hora',
];

export function CTASection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section
      id="agendar"
      className="relative py-20 sm:py-28 overflow-hidden"
      aria-labelledby="cta-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" aria-hidden="true" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <h2 id="cta-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Pronto para visitar seu próximo lar?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl">
              Agende em 30 segundos. Sem compromisso. Nosso corretor entra em contato para confirmar
              e alinhar suas preferências.
            </p>

            {/* Benefits */}
            <div className="space-y-3 mb-8" role="list">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-blue-100" role="listitem">
                  <CheckCircle className="h-5 w-5 text-green-300 flex-shrink-0" aria-hidden="true" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger>
                <Link
                  href="#agendar-form"
                  className="inline-flex items-center justify-center gap-3 w-full sm:w-auto rounded-lg bg-white px-8 py-4 text-lg font-medium text-blue-700 hover:bg-blue-50 shadow-lg transition-colors"
                >
                  Quero agendar minha visita
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </DialogTrigger>
              <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader className="pb-4">
                  <DialogTitle className="text-xl">Agendar visita</DialogTitle>
                  <DialogDescription className="text-blue-100">
                    Preencha os dados e confirmamos via WhatsApp em minutos
                  </DialogDescription>
                </DialogHeader>
                <AppointmentForm
                  inline
                  onSuccess={() => setIsDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </div>

          {/* Right: Visual / Form Preview */}
          <div className="relative" aria-hidden="true">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-8 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Agendamento Rápido</h3>
                  <p className="text-blue-200 text-sm">Preencha e confirmamos em minutos</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Nome completo', placeholder: 'João Silva' },
                  { label: 'WhatsApp', placeholder: '(11) 99999-9999' },
                  { label: 'E-mail', placeholder: 'joao@email.com' },
                  { label: 'Bairro de interesse', placeholder: 'Vila Madalena, Pinheiros...' },
                  { label: 'Data preferida', type: 'date' },
                ].map((field, i) => (
                  <div key={i} className="relative">
                    <label className="block text-xs text-blue-200 mb-1">{field.label}</label>
                    <input
                      type={field.type || 'text'}
                      placeholder={field.placeholder}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                      disabled
                      aria-hidden="true"
                    />
                  </div>
                ))}
                <Button
                  className="w-full py-3 bg-white text-blue-700 hover:bg-blue-50 font-semibold"
                  disabled
                  aria-hidden="true"
                >
                  Agendar minha visita
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-white/20 flex items-center justify-center gap-4 text-sm text-blue-200">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>Dados protegidos (LGPD)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Confirmação via WhatsApp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}