import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Types para o banco de dados
export interface Appointment {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  preferred_date: string;
  preferred_time: string;
  property_interest: string | null;
  message: string | null;
  lgpd_consent: boolean;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes: string | null;
}

export interface Property {
  id: string;
  created_at: string;
  title: string;
  neighborhood: string;
  city: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  parking: number;
  type: 'apartment' | 'house' | 'penthouse';
  image_url: string | null;
  featured: boolean;
  status: 'available' | 'sold' | 'rented';
}

// Lazy initialization - only create client when needed (client-side)
let supabaseClient: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (supabaseClient) return supabaseClient;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    // Throw a clear error if used without configuration
    throw new Error(
      'Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY nas variáveis de ambiente.'
    );
  }

  supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  return supabaseClient;
}

// Funções helper para appointments
export async function createAppointment(data: Omit<Appointment, 'id' | 'created_at' | 'status' | 'notes'>) {
  const supabase = getClient();
  const { data: appointment, error } = await supabase
    .from('appointments')
    .insert({
      ...data,
      status: 'pending',
    })
    .select()
    .single();

  if (error) throw error;
  return appointment;
}

export async function getAppointments() {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Appointment[];
}

export async function updateAppointmentStatus(id: string, status: Appointment['status']) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('appointments')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Funções helper para properties
export async function getFeaturedProperties() {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('featured', true)
    .eq('status', 'available')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Property[];
}

export async function getAllProperties() {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('status', 'available')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Property[];
}