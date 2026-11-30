export interface FinancingInput {
  propertyValue: number;
  downPayment: number;
  termYears: number;
  annualRate: number;
}

export interface FinancingResult {
  financedAmount: number;
  downPaymentPercent: number;
  // SAC (Sistema de Amortização Constante)
  sac: {
    firstInstallment: number;
    lastInstallment: number;
    totalPaid: number;
    totalInterest: number;
    monthlyAmortization: number;
  };
  // Price (Tabela Price)
  price: {
    installment: number;
    totalPaid: number;
    totalInterest: number;
  };
}

export const INTEREST_RATE_OPTIONS = [8.5, 9.5, 10.5, 11.5, 12.5] as const;
export const TERM_OPTIONS = [5, 10, 15, 20, 25, 30, 35] as const;

export const MIN_DOWN_PAYMENT_PERCENT = 20;

export function calculateFinancing(input: FinancingInput): FinancingResult {
  const { propertyValue, downPayment, termYears, annualRate } = input;

  const financedAmount = propertyValue - downPayment;
  const downPaymentPercent = (downPayment / propertyValue) * 100;
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = termYears * 12;
  const monthlyAmortization = financedAmount / totalMonths;

  // SAC Calculation
  // First installment: amortization + interest on full balance
  const sacFirstInstallment = monthlyAmortization + financedAmount * monthlyRate;
  // Last installment: amortization + interest on last amortization
  const sacLastInstallment = monthlyAmortization + monthlyAmortization * monthlyRate;
  // Total interest SAC: sum of interest on decreasing balance
  // Interest each month = remainingBalance * monthlyRate
  // Sum = monthlyRate * financedAmount * (totalMonths + 1) / 2
  const sacTotalInterest = monthlyRate * financedAmount * (totalMonths + 1) / 2;
  const sacTotalPaid = financedAmount + sacTotalInterest;

  // Price Calculation
  // PMT = P * i * (1+i)^n / ((1+i)^n - 1)
  const priceInstallment =
    monthlyRate > 0
      ? (financedAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : financedAmount / totalMonths;
  const priceTotalPaid = priceInstallment * totalMonths;
  const priceTotalInterest = priceTotalPaid - financedAmount;

  return {
    financedAmount,
    downPaymentPercent,
    sac: {
      firstInstallment: sacFirstInstallment,
      lastInstallment: sacLastInstallment,
      totalPaid: sacTotalPaid,
      totalInterest: sacTotalInterest,
      monthlyAmortization,
    },
    price: {
      installment: priceInstallment,
      totalPaid: priceTotalPaid,
      totalInterest: priceTotalInterest,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyWithCents(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function validateFinancingInput(input: Partial<FinancingInput>): string[] {
  const errors: string[] = [];

  if (!input.propertyValue || input.propertyValue <= 0) {
    errors.push('Valor do imóvel deve ser maior que zero');
  }

  if (input.downPayment === undefined || input.downPayment < 0) {
    errors.push('Valor da entrada é obrigatório');
  } else if (input.propertyValue && input.downPayment / input.propertyValue * 100 < MIN_DOWN_PAYMENT_PERCENT) {
    errors.push(`Entrada mínima é ${MIN_DOWN_PAYMENT_PERCENT}% do valor do imóvel`);
  }

  if (!input.termYears || input.termYears <= 0) {
    errors.push('Prazo deve ser maior que zero');
  }

  if (!input.annualRate || input.annualRate <= 0) {
    errors.push('Taxa de juros deve ser maior que zero');
  }

  return errors;
}