import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { appointmentSchema } from '@/lib/schemas';

// Rate limiting store (in production, use Redis/Upstash)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  // Use IP + User-Agent for basic fingerprinting
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';
  const ua = request.headers.get('user-agent') || 'unknown';
  return `${ip}:${ua.slice(0, 50)}`;
}

function checkRateLimit(key: string): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 5; // 5 requests per 15 min per IP

  const record = rateLimitStore.get(key);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs };
  }

  if (record.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetTime: record.resetTime };
  }

  record.count++;
  return { allowed: true, remaining: maxRequests - record.count, resetTime: record.resetTime };
}

// Honeypot field name (invisible to humans, filled by bots)
const HONEYPOT_FIELD = 'website_url';

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    const rateLimit = checkRateLimit(rateLimitKey);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Muitas tentativas. Tente novamente em 15 minutos.' },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((rateLimit.resetTime - Date.now()) / 1000)) } }
      );
    }

    // Parse body
    const body = await request.json();

    // Honeypot check (bot detection)
    if (body[HONEYPOT_FIELD]) {
      // Silently succeed but don't save (bot trap)
      return NextResponse.json({ success: true, message: 'Agendamento confirmado!' });
    }

    // Validate with Zod
    const validation = appointmentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Server-side Supabase client with service role (bypasses RLS for insert)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Supabase server config missing');
      return NextResponse.json(
        { error: 'Serviço indisponível no momento' },
        { status: 503 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false },
    });

    // Insert appointment
    const { data: appointment, error } = await supabase
      .from('appointments')
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        preferred_date: data.preferredDate,
        preferred_time: data.preferredTime,
        property_interest: data.propertyInterest || null,
        message: data.message || null,
        lgpd_consent: data.lgpd,
        status: 'pending',
        user_agent: request.headers.get('user-agent') || null,
        // IP will be captured by Supabase if needed via edge function
      })
      .select()
      .single();

    if (error) {
      // Don't expose internal error details
      console.error('Appointment insert error:', error.code);
      return NextResponse.json(
        { error: 'Erro ao salvar agendamento. Tente novamente.' },
        { status: 500 }
      );
    }

    // Success response (no sensitive data)
    return NextResponse.json(
      { success: true, message: 'Agendamento confirmado! Entraremos em contato via WhatsApp em minutos.' },
      {
        status: 201,
        headers: {
          'X-RateLimit-Remaining': String(rateLimit.remaining),
          'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetTime / 1000)),
        },
      }
    );
  } catch (error) {
    // Safe error logging (no PII)
    const errorMessage = error instanceof Error ? error.message : 'unknown error';
    console.error('API appointments error:', errorMessage);

    return NextResponse.json(
      { error: 'Erro interno. Tente novamente mais tarde.' },
      { status: 500 }
    );
  }
}

// GET method for admin (protected by auth in future)
export async function GET(request: NextRequest) {
  // TODO: Add admin authentication check
  return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
}