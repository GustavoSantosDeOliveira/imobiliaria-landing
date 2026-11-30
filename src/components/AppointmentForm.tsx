'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Loader2, AlertCircle, CheckCircle, Mail, Phone, Calendar, Clock, MapPin, MessageSquare, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { appointmentSchema, AppointmentFormData } from '@/lib/schemas';
import { cn } from '@/lib/utils';

const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30', '19:00',
];

const NEIGHBORHOODS = [
  'Vila Madalena', 'Pinheiros', 'Jardins', 'Moema', 'Itaim Bibi',
  'Vila Olímpia', 'Brooklin', 'Campo Belo', 'Alphaville', 'Tamboré',
  'Granja Viana', 'Cotia', 'Barueri', 'Santana', 'Tatuapé',
  'Mooca', 'Vila Prudente', 'Outro',
];

export function AppointmentForm({
  initialData,
  onSuccess,
  className,
  inline = false
}: {
  initialData?: Partial<AppointmentFormData>;
  onSuccess?: () => void;
  className?: string;
  inline?: boolean;
}) {
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting: isFormSubmitting },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema) as any,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      propertyInterest: '',
      message: '',
      lgpd: false,
      ...initialData,
    },
    mode: 'onChange',
  });

  const preferredDate = watch('preferredDate');

  // Generate available dates (next 30 days, excluding Sundays)
  const availableDates = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    // Skip Sundays (0)
    if (date.getDay() === 0) return null;
    return date.toISOString().split('T')[0];
  }).filter(Boolean) as string[];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  const handleSubmitForm = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    try {
      // Call server-side API route (not direct Supabase)
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        // Handle validation errors from server
        if (response.status === 400 && result.details) {
          // Set field errors from server validation
          Object.entries(result.details).forEach(([field, messages]) => {
            if (Array.isArray(messages)) {
              messages.forEach((msg: string) => {
                // Note: react-hook-form setError would need the field name
                // For now, show generic error
              });
            }
          });
        }
        throw new Error(result.error || 'Erro ao agendar');
      }

      setNotification({ type: 'success', message: result.message || 'Agendamento confirmado! Entraremos em contato via WhatsApp em minutos.' });
      reset();
      onSuccess?.();
    } catch (error) {
      // Safe error logging
      const errorMsg = error instanceof Error ? error.message : 'Erro desconhecido';
      console.error('Erro ao agendar:', errorMsg);
      setNotification({ type: 'error', message: 'Erro ao agendar. Tente novamente ou chame no WhatsApp.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers
        .replace(/^(\d{2})(\d)/g, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2');
    }
    return value;
  };

  const NotificationBanner = () => {
    if (!notification) return null;
    return (
      <div
        className={cn(
          'fixed bottom-4 right-4 z-50 w-80 md:w-96 animate-slide-in',
          notification.type === 'success'
            ? 'bg-green-50 border-green-200 text-green-800'
            : 'bg-red-50 border-red-200 text-red-800'
        )}
        role="alert"
        aria-live="polite"
      >
        <div className="flex items-start gap-3 p-4 rounded-xl border shadow-lg">
          <div className="flex-shrink-0 mt-0.5">
            {notification.type === 'success' ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">
              {notification.type === 'success' ? 'Sucesso!' : 'Erro'}
            </p>
            <p className="text-sm mt-0.5">{notification.message}</p>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Fechar notificação"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  };

  if (inline) {
    return (
      <>
        <NotificationBanner />
        <form onSubmit={handleSubmit(handleSubmitForm)} className={cn('space-y-4', className)} noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Label htmlFor="name" className="block text-sm font-medium text-neutral-900 mb-1">
                Nome completo <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Seu nome completo"
                className={cn(errors.name && 'border-red-500 focus:ring-red-500')}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="block text-sm font-medium text-neutral-900 mb-1">
                E-mail <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="seu@email.com"
                  className={cn('pl-10', errors.email && 'border-red-500 focus:ring-red-500')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">{errors.email.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phone" className="block text-sm font-medium text-neutral-900 mb-1">
                WhatsApp <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
                <Input
                  id="phone"
                  {...register('phone')}
                  placeholder="(11) 99999-9999"
                  onChange={(e) => {
                    const formatted = formatPhone(e.target.value);
                    e.target.value = formatted;
                    setValue('phone', formatted, { shouldValidate: true });
                  }}
                  className={cn('pl-10', errors.phone && 'border-red-500 focus:ring-red-500')}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  maxLength={15}
                />
              </div>
              {errors.phone && (
                <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="preferredDate" className="block text-sm font-medium text-neutral-900 mb-1">
                Data preferida <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
                <Select {...register('preferredDate')}>
                  <SelectTrigger id="preferredDate" className={cn('pl-10', errors.preferredDate && 'border-red-500 focus:ring-red-500')} aria-invalid={errors.preferredDate ? 'true' : 'false'}>
                    <SelectValue placeholder="Selecione a data" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDates.map((date) => (
                      <SelectItem key={date} value={date}>
                        {formatDate(date)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {errors.preferredDate && (
                <p id="preferredDate-error" className="mt-1 text-sm text-red-600" role="alert">{errors.preferredDate.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="preferredTime" className="block text-sm font-medium text-neutral-900 mb-1">
                Horário preferido <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
                <Select {...register('preferredTime')}>
                  <SelectTrigger id="preferredTime" className={cn('pl-10', errors.preferredTime && 'border-red-500 focus:ring-red-500')} aria-invalid={errors.preferredTime ? 'true' : 'false'}>
                    <SelectValue placeholder="Selecione o horário" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((time) => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {errors.preferredTime && (
                <p id="preferredTime-error" className="mt-1 text-sm text-red-600" role="alert">{errors.preferredTime.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="propertyInterest" className="block text-sm font-medium text-neutral-900 mb-1">
                Bairro/Região de interesse
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
                <Select {...register('propertyInterest')}>
                  <SelectTrigger id="propertyInterest" className="pl-10">
                    <SelectValue placeholder="Selecione ou digite o bairro" />
                  </SelectTrigger>
                  <SelectContent>
                    {NEIGHBORHOODS.map((neighborhood) => (
                      <SelectItem key={neighborhood} value={neighborhood}>{neighborhood}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="message" className="block text-sm font-medium text-neutral-900 mb-1">
                Observações (opcional)
              </Label>
              <Textarea
                id="message"
                {...register('message')}
                placeholder="Tipo de imóvel desejado, faixa de preço, necessidades especiais..."
                rows={3}
                className="min-h-[80px]"
              />
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="lgpd"
                  {...register('lgpd')}
                  aria-describedby="lgpd-text"
                  className={cn(errors.lgpd && 'border-red-500')}
                />
                <div className="text-sm text-neutral-600">
                  <span id="lgpd-text">
                    Declaro que li e concordo com a <a href="#privacidade" className="text-blue-600 underline hover:text-blue-700">Política de Privacidade</a> e autorizo o uso dos meus dados para contato comercial.
                  </span>
                </div>
              </div>
              {errors.lgpd && (
                <p id="lgpd-error" className="mt-1 text-sm text-red-600" role="alert">{errors.lgpd.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <Button
                type="submit"
                className="w-full py-3 text-lg"
                size="lg"
                disabled={isSubmitting || isFormSubmitting}
              >
                {isSubmitting || isFormSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                    Agendando...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-5 w-5" aria-hidden="true" />
                    Confirmar agendamento
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-neutral-500 mt-2">
                Entraremos em contato via WhatsApp em até 15 minutos para confirmar.
              </p>
            </div>
          </div>
        </form>
      </>
    );
  }

  // Modal/Full page version
  return (
    <Card className={cn('max-w-md w-full mx-auto', className)}>
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl">Agendar visita</CardTitle>
        <p className="text-neutral-600 mt-1">Preencha os dados e confirmamos via WhatsApp</p>
      </CardHeader>
      <CardContent>
        <AppointmentForm inline initialData={initialData} onSuccess={onSuccess} />
      </CardContent>
    </Card>
  );
}