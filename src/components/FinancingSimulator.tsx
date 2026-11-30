'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calculator, TrendingUp, Minus, Plus, Info, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { financingSchema, FinancingFormData } from '@/lib/schemas';
import {
  calculateFinancing,
  formatCurrency,
  formatCurrencyWithCents,
  INTEREST_RATE_OPTIONS,
  TERM_OPTIONS,
  MIN_DOWN_PAYMENT_PERCENT,
  FinancingResult,
} from '@/lib/financing';
import { cn } from '@/lib/utils';

const defaultValues: FinancingFormData = {
  propertyValue: 1000000,
  downPayment: 200000,
  termYears: 20,
  annualRate: 9.5,
};

function createFormData(overrides: Partial<FinancingFormData>): FinancingFormData {
  return { ...defaultValues, ...overrides };
}

export function FinancingSimulator() {
  const [result, setResult] = useState<FinancingResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState<'sac' | 'price'>('sac');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FinancingFormData>({
    resolver: zodResolver(financingSchema) as any,
    defaultValues,
    mode: 'onChange',
  });

  const propertyValue = watch('propertyValue');
  const downPayment = watch('downPayment');

  // Auto-adjust down payment to minimum 20% when property value changes
  // But only if user hasn't manually entered a different value
  const minDownPayment = propertyValue ? Math.ceil(propertyValue * (MIN_DOWN_PAYMENT_PERCENT / 100)) : 0;

  const handleCalculate = (data: FinancingFormData) => {
    const calculation = calculateFinancing(data);
    setResult(calculation);
    setShowResults(true);
    // Scroll to results
    document.getElementById('financing-results')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handlePropertyValueChange = (value: string) => {
    const numValue = parseFloat(value.replace(/[^\d]/g, '')) || 0;
    setValue('propertyValue', numValue);
    // Only auto-update downPayment if it's at the minimum
    if (downPayment === Math.ceil((propertyValue || 0) * (MIN_DOWN_PAYMENT_PERCENT / 100))) {
      setValue('downPayment', Math.ceil(numValue * (MIN_DOWN_PAYMENT_PERCENT / 100)));
    }
  };

  const handleDownPaymentChange = (value: string) => {
    const numValue = parseFloat(value.replace(/[^\d]/g, '')) || 0;
    setValue('downPayment', numValue);
  };

  if (!result) {
    // Return early with just the form if no calculation yet
    return (
      <section
        id="simulador"
        className="py-20 sm:py-28 bg-neutral-50"
        aria-labelledby="simulator-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-4">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Simulador de Financiamento</span>
              </div>
              <h2 id="simulator-title" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
                Simule sua parcela mensal
              </h2>
              <p className="text-lg text-neutral-600 mb-8">
                Descubra quanto fica o financiamento do seu imóvel. Valores de referência baseados nas principais instituições financeiras.
              </p>

              <div className="space-y-3 text-sm text-neutral-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span>Sistemas SAC e Price</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span>Taxas de referência do mercado</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span>Sem compromisso e sem cadastro</span>
                </div>
              </div>
            </div>

            <FinancingForm
              register={register}
              errors={errors}
              propertyValue={propertyValue}
              downPayment={downPayment}
              minDownPayment={minDownPayment}
              handlePropertyValueChange={handlePropertyValueChange}
              handleDownPaymentChange={handleDownPaymentChange}
              handleCalculate={handleCalculate}
              isSubmitting={isSubmitting}
              handleSubmit={handleSubmit}
            />
          </div>
        </div>
      </section>
    );
  }

  // Show results with form
  const sac = result.sac;
  const price = result.price;

  return (
    <section
      id="simulador"
      className="py-20 sm:py-28 bg-neutral-50"
      aria-labelledby="simulator-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-4">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Simulador de Financiamento</span>
            </div>
            <h2 id="simulator-title" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Simule sua parcela mensal
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              Descubra quanto fica o financiamento do seu imóvel. Valores de referência baseados nas principais instituições financeiras.
            </p>

            <div className="space-y-3 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                <span>Sistemas SAC e Price</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                <span>Taxas de referência do mercado</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                <span>Sem compromisso e sem cadastro</span>
              </div>
            </div>

            {/* Quick adjustment buttons */}
            <div className="mt-8 p-4 bg-white rounded-xl border border-neutral-200">
              <h4 className="font-medium text-neutral-900 mb-3">Teste cenários rápidos</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Entrada 20%', downPaymentPercent: 20 },
                  { label: 'Entrada 30%', downPaymentPercent: 30 },
                  { label: 'Entrada 50%', downPaymentPercent: 50 },
                ].map((scenario) => (
                  <Button
                    key={scenario.label}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newDownPayment = Math.ceil((propertyValue || 1000000) * scenario.downPaymentPercent / 100);
                      setValue('downPayment', newDownPayment);
                      handleCalculate({ ...defaultValues, propertyValue: propertyValue || 1000000, downPayment: newDownPayment });
                    }}
                    className={cn(
                      result.downPaymentPercent >= scenario.downPaymentPercent - 1 &&
                      result.downPaymentPercent <= scenario.downPaymentPercent + 1
                        ? 'bg-blue-50 border-blue-300 text-blue-700'
                        : ''
                    )}
                  >
                    {scenario.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky top-24">
            <FinancingForm
              register={register}
              errors={errors}
              propertyValue={propertyValue}
              downPayment={downPayment}
              minDownPayment={minDownPayment}
              handlePropertyValueChange={handlePropertyValueChange}
              handleDownPaymentChange={handleDownPaymentChange}
              handleCalculate={handleCalculate}
              isSubmitting={isSubmitting}
              handleSubmit={handleSubmit}
            />

            {/* Results Panel */}
            <div id="financing-results" className="mt-6 animate-fade-in" role="region" aria-label="Resultado da simulação" aria-live="polite">
              <Card className="border-blue-200 bg-white">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Resultado da simulação</CardTitle>
                    <Badge variant="secondary" className="text-xs">
                      {formatCurrency(result.financedAmount)} financiado
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Tab Switcher */}
                  <div className="flex rounded-lg bg-neutral-100 p-1" role="tablist" aria-label="Sistema de amortização">
                    <button
                      role="tab"
                      aria-selected={activeTab === 'sac'}
                      aria-controls="sac-panel"
                      id="sac-tab"
                      onClick={() => setActiveTab('sac')}
                      className={cn(
                        'flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors',
                        activeTab === 'sac'
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-900'
                      )}
                    >
                      SAC (Amortização Constante)
                    </button>
                    <button
                      role="tab"
                      aria-selected={activeTab === 'price'}
                      aria-controls="price-panel"
                      id="price-tab"
                      onClick={() => setActiveTab('price')}
                      className={cn(
                        'flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors',
                        activeTab === 'price'
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-900'
                      )}
                    >
                      Price (Parcela Fixa)
                    </button>
                  </div>

                  {/* SAC Results */}
                  <div
                    role="tabpanel"
                    id="sac-panel"
                    aria-labelledby="sac-tab"
                    hidden={activeTab !== 'sac'}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-3 gap-4">
                      <ResultCard
                        icon={TrendingUp}
                        label="Parcela inicial"
                        value={formatCurrencyWithCents(sac.firstInstallment)}
                        description="Diminui ao longo do tempo"
                      />
                      <ResultCard
                        icon={Minus}
                        label="Parcela final"
                        value={formatCurrencyWithCents(sac.lastInstallment)}
                        description="Apenas amortização + juros residuais"
                      />
                      <ResultCard
                        icon={Calculator}
                        label="Amortização mensal"
                        value={formatCurrencyWithCents(sac.monthlyAmortization)}
                        description="Valor fixo que abate o principal"
                      />
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                      <ResultCard
                        icon={TrendingUp}
                        label="Total pago (com juros)"
                        value={formatCurrency(sac.totalPaid)}
                        description={`Juros: ${formatCurrency(sac.totalInterest)}`}
                        highlight
                      />
                      <ResultCard
                        icon={Calculator}
                        label="Valor financiado"
                        value={formatCurrency(result.financedAmount)}
                        description={`Entrada: ${formatCurrency((propertyValue || 0) - result.financedAmount)} (${result.downPaymentPercent.toFixed(1)}%)`}
                      />
                    </div>

                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                      <p className="text-sm text-blue-800 flex items-center gap-2">
                        <Info className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                        <span>
                          <strong>SAC:</strong> Parcelas começam mais altas e diminuem mês a mês. Total de juros menor que Price.
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Price Results */}
                  <div
                    role="tabpanel"
                    id="price-panel"
                    aria-labelledby="price-tab"
                    hidden={activeTab !== 'price'}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-3 gap-4">
                      <ResultCard
                        icon={TrendingUp}
                        label="Parcela fixa mensal"
                        value={formatCurrencyWithCents(price.installment)}
                        description="Não muda durante todo o financiamento"
                        highlight
                      />
                      <ResultCard
                        icon={Calculator}
                        label="Total de parcelas"
                        value={`${(TERM_OPTIONS.find(t => t === (watch('termYears') as number)) ?? 20) * 12} meses`}
                        description={`Prazo: ${(watch('termYears') as number) ?? 20} anos`}
                      />
                      <ResultCard
                        icon={Minus}
                        label="Amortização inicial"
                        value={formatCurrencyWithCents(price.installment - (result.financedAmount * ((watch('annualRate') as number) || 9.5) / 100 / 12))}
                        description="Parte que abate o principal no 1º mês"
                      />
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                      <ResultCard
                        icon={TrendingUp}
                        label="Total pago (com juros)"
                        value={formatCurrency(price.totalPaid)}
                        description={`Juros: ${formatCurrency(price.totalInterest)}`}
                        highlight
                      />
                      <ResultCard
                        icon={Calculator}
                        label="Valor financiado"
                        value={formatCurrency(result.financedAmount)}
                        description={`Entrada: ${formatCurrency((propertyValue || 0) - result.financedAmount)} (${result.downPaymentPercent.toFixed(1)}%)`}
                      />
                    </div>

                    <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                      <p className="text-sm text-amber-800 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                        <span>
                          <strong>Price:</strong> Parcelas fixas, mas juros totais maiores. Ideal para quem prefere previsibilidade.
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-neutral-200">
                    <Link
                      href="#agendar"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 text-lg rounded-lg bg-blue-600 px-4 text-white hover:bg-blue-700 transition-colors"
                    >
                      Agendar visita para negociar condições reais
                      <Calculator className="h-5 w-5" aria-hidden="true" />
                    </Link>
                    <p className="text-center text-xs text-neutral-500 mt-3">
                      * Simulação referencial. Condições finais sujeitas à análise de crédito e aprovação bancária.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Form Component
function FinancingForm({
  register,
  errors,
  propertyValue,
  downPayment,
  minDownPayment,
  handlePropertyValueChange,
  handleDownPaymentChange,
  handleCalculate,
  isSubmitting,
  handleSubmit,
}: {
  register: ReturnType<typeof useForm<FinancingFormData>>['register'];
  errors: ReturnType<typeof useForm<FinancingFormData>>['formState']['errors'];
  propertyValue: number;
  downPayment: number;
  minDownPayment: number;
  handlePropertyValueChange: (value: string) => void;
  handleDownPaymentChange: (value: string) => void;
  handleCalculate: (data: FinancingFormData) => void;
  isSubmitting: boolean;
  handleSubmit: ReturnType<typeof useForm<FinancingFormData>>['handleSubmit'];
}) {
  return (
    <Card className="bg-white border-neutral-200 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Preencha os dados</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleCalculate)} className="space-y-5" noValidate>
          {/* Property Value */}
          <div>
            <Label htmlFor="propertyValue" className="text-sm font-medium text-neutral-900">
              Valor do imóvel (R$)
            </Label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true">R$</span>
              <Input
                id="propertyValue"
                type="text"
                placeholder="1.000.000"
                value={propertyValue?.toLocaleString('pt-BR') || ''}
                onChange={(e) => handlePropertyValueChange(e.target.value)}
                className={cn(
                  'pl-7 pr-10',
                  errors.propertyValue && 'border-red-500 focus:ring-red-500'
                )}
                aria-invalid={errors.propertyValue ? 'true' : 'false'}
                aria-describedby={errors.propertyValue ? 'propertyValue-error' : undefined}
                inputMode="numeric"
              />
              <Info className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
            </div>
            {errors.propertyValue && (
              <p id="propertyValue-error" className="mt-1 text-sm text-red-600 flex items-center gap-1" role="alert">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.propertyValue.message}
              </p>
            )}
          </div>

          {/* Down Payment */}
          <div>
            <Label htmlFor="downPayment" className="text-sm font-medium text-neutral-900">
              Entrada (R$) <span className="text-neutral-500 font-normal">(mín. {MIN_DOWN_PAYMENT_PERCENT}%)</span>
            </Label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true">R$</span>
              <Input
                id="downPayment"
                type="text"
                placeholder="200.000"
                value={downPayment?.toLocaleString('pt-BR') || ''}
                onChange={(e) => handleDownPaymentChange(e.target.value)}
                className={cn(
                  'pl-7 pr-10',
                  errors.downPayment && 'border-red-500 focus:ring-red-500'
                )}
                aria-invalid={errors.downPayment ? 'true' : 'false'}
                aria-describedby={errors.downPayment ? 'downPayment-error' : 'downPayment-hint'}
                inputMode="numeric"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500" aria-hidden="true">
                {propertyValue ? `${((downPayment || 0) / propertyValue * 100).toFixed(1)}%` : '0%'}
              </span>
            </div>
            <p id="downPayment-hint" className="mt-1 text-xs text-neutral-500">
              Mínimo: {formatCurrency(minDownPayment)} ({MIN_DOWN_PAYMENT_PERCENT}% do valor do imóvel)
            </p>
            {errors.downPayment && (
              <p id="downPayment-error" className="mt-1 text-sm text-red-600 flex items-center gap-1" role="alert">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.downPayment.message}
              </p>
            )}
          </div>

          {/* Term */}
          <div>
            <Label htmlFor="termYears" className="text-sm font-medium text-neutral-900">
              Prazo (anos)
            </Label>
            <Select
              {...register('termYears')}
              onValueChange={(value: string | null) => value && handleCalculate(createFormData({ termYears: parseInt(value) }))}
            >
              <SelectTrigger id="termYears" aria-invalid={errors.termYears ? 'true' : 'false'}>
                <SelectValue placeholder="Selecione o prazo" />
              </SelectTrigger>
              <SelectContent>
                {TERM_OPTIONS.map((term) => (
                  <SelectItem key={term} value={String(term)}>
                    {term} anos ({term * 12} meses)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.termYears && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1" role="alert">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.termYears.message}
              </p>
            )}
          </div>

          {/* Interest Rate */}
          <div>
            <Label htmlFor="annualRate" className="text-sm font-medium text-neutral-900">
              Taxa de juros a.a. <span className="text-neutral-500 font-normal">(referência)</span>
            </Label>
            <Select
              {...register('annualRate')}
              onValueChange={(value: string | null) => value && handleCalculate(createFormData({ annualRate: parseFloat(value) }))}
            >
              <SelectTrigger id="annualRate" aria-invalid={errors.annualRate ? 'true' : 'false'}>
                <SelectValue placeholder="Selecione a taxa" />
              </SelectTrigger>
              <SelectContent>
                {INTEREST_RATE_OPTIONS.map((rate) => (
                  <SelectItem key={rate} value={String(rate)}>
                    {rate}% a.a.
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.annualRate && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1" role="alert">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.annualRate.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full py-3" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Calculando...' : 'Calcular financiamento'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// Result Card Component
function ResultCard({
  icon: Icon,
  label,
  value,
  description,
  highlight = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  description: string;
  highlight?: boolean;
}) {
  return (
    <div className={cn(
      'p-4 rounded-xl border',
      highlight
        ? 'bg-blue-50 border-blue-200'
        : 'bg-neutral-50 border-neutral-200'
    )}>
      <div className="flex items-center gap-2 text-sm text-neutral-500 mb-1">
        <Icon className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className={cn('text-2xl font-bold', highlight ? 'text-blue-700' : 'text-neutral-900')}>
        {value}
      </div>
      <p className="text-xs text-neutral-500 mt-1">{description}</p>
    </div>
  );
}