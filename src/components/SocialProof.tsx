import { CheckCircle, Award, Building2, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

const trustItems = [
  { icon: CheckCircle, value: '500+', label: 'Famílias realizadas' },
  { icon: Award, value: '98%', label: 'Satisfação dos clientes' },
  { icon: Building2, value: '12+', label: 'Anos de experiência' },
  { icon: Users, value: '50+', label: 'Corretores especialistas' },
];

export function SocialProof() {
  return (
    <section
      className="py-12 bg-white border-y border-neutral-200"
      aria-label="Indicadores de confiança"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6"
              role="listitem"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 mb-4" aria-hidden="true">
                <item.icon className="h-7 w-7" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-neutral-900">{item.value}</div>
              <div className="text-neutral-600 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}