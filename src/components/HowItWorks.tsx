'use client';

import { Calendar, MapPin, Key, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  {
    number: '01',
    icon: Calendar,
    title: 'Agende sua visita',
    description: 'Escolha data e horário pelo site ou WhatsApp. Nós confirmamos em minutos.',
    details: ['Disponibilidade 24/7', 'Confirmação instantânea', 'Reminders automáticos'],
  },
  {
    number: '02',
    icon: MapPin,
    title: 'Visite com especialista',
    description: 'Corretor do bairro acompanha, mostra pontos fortes e responde tudo na hora.',
    details: ['Tour guiado', 'Análise de valorização', 'Comparativo de opções'],
  },
  {
    number: '03',
    icon: Key,
    title: 'Feche com segurança',
    description: 'Assessoria jurídica, negociação transparente e chaves na mão sem dor de cabeça.',
    details: ['Documentação revisada', 'Financiamento facilitado', 'Pós-venda incluso'],
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="py-20 sm:py-28 bg-neutral-50"
      aria-labelledby="how-it-works-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="how-it-works-title" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            Simples em 3 passos
          </h2>
          <p className="text-lg text-neutral-600">
            Do primeiro clique às chaves na mão: nós cuidamos de toda a burocracia para você.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <article
              key={index}
              className="relative group p-8 bg-white rounded-2xl border border-neutral-200 hover:shadow-xl hover:border-blue-200 transition-all duration-500"
            >
              {/* Step number */}
              <div className="absolute -top-3 left-8 px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                {step.number}
              </div>

              {/* Icon */}
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors" aria-hidden="true">
                <step.icon className="h-7 w-7" />
              </div>

              <h3 className="text-xl font-semibold text-neutral-900 mb-3">{step.title}</h3>
              <p className="text-neutral-600 mb-6">{step.description}</p>

              <ul className="space-y-2" role="list">
                {step.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-neutral-600 group-hover:text-neutral-700 transition-colors">
                    <ArrowRight className="h-4 w-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}