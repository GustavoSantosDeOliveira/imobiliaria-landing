import { MapPin, Smartphone, FileText, Handshake, Shield, Clock, Users, Home } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const differentials = [
  {
    icon: MapPin,
    title: 'Especialistas por bairro',
    description: 'Corretores que moram e conhecem cada rua, comércio, escolas e valorização da região.',
  },
  {
    icon: Smartphone,
    title: 'Agendamento 24/7 online',
    description: 'Marque visitas pelo site, WhatsApp ou app. Confirmação instantânea e lembrete automático.',
  },
  {
    icon: FileText,
    title: 'Documentação sem dor de cabeça',
    description: 'Assessoria jurídica completa: matrícula, certidões, ITBI, escritura — nós cuidamos de tudo.',
  },
  {
    icon: Handshake,
    title: 'Negociação transparente',
    description: 'Dados de mercado reais, comparativos de vendas recentes e estratégia de oferta clara.',
  },
  {
    icon: Shield,
    title: 'Segurança em primeiro lugar',
    description: 'Verificação de propriedade, ônus, ações judiciais e regularidade fiscal antes da visita.',
  },
  {
    icon: Clock,
    title: 'Processo 3x mais rápido',
    description: 'Da visita à assinatura em média 21 dias. Fluxo digital elimina idas a cartório desnecessárias.',
  },
  {
    icon: Users,
    title: 'Equipe multidisciplinar',
    description: 'Corretor, advogado, assessor de financiamento e pós-venda dedicados ao seu caso.',
  },
  {
    icon: Home,
    title: 'Pós-venda incluso',
    description: 'Mudança, reforma, decoração e gestão de aluguel. Continuamos ao seu lado depois das chaves.',
  },
];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="py-20 sm:py-28 bg-neutral-50"
      aria-labelledby="differentials-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="differentials-title" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            Por que escolher a Prime Imóveis
          </h2>
          <p className="text-lg text-neutral-600">
            Não somos apenas corretores. Somos parceiros na conquista do seu lar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((diff, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:border-blue-200 transition-all duration-300 border-neutral-200"
            >
              <CardContent className="p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors mb-4" aria-hidden="true">
                  <diff.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{diff.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{diff.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}