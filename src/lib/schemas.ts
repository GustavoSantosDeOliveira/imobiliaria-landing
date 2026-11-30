import { z } from 'zod';

export const financingSchema = z.object({
  propertyValue: z.coerce.number().min(1, 'Valor do imóvel deve ser maior que zero'),
  downPayment: z.coerce.number().min(0, 'Entrada não pode ser negativa'),
  termYears: z.coerce.number().min(1, 'Prazo deve ser maior que zero'),
  annualRate: z.coerce.number().min(0.1, 'Taxa deve ser maior que zero'),
}).refine(
  (data) => data.downPayment / data.propertyValue * 100 >= 20,
  {
    message: 'Entrada mínima é 20% do valor do imóvel',
    path: ['downPayment'],
  }
);

export type FinancingFormData = z.infer<typeof financingSchema>;

export const appointmentSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone inválido').max(15, 'Telefone inválido'),
  preferredDate: z.string().min(1, 'Selecione uma data'),
  preferredTime: z.string().min(1, 'Selecione um horário'),
  propertyInterest: z.string().optional(),
  message: z.string().optional(),
  lgpd: z.boolean().refine((val) => val === true, 'Você deve aceitar os termos'),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone inválido').optional(),
  subject: z.string().min(1, 'Selecione um assunto'),
  message: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
  lgpd: z.boolean().refine((val) => val === true, 'Você deve aceitar os termos'),
});

export type ContactFormData = z.infer<typeof contactSchema>;