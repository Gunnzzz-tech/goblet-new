import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://dbhrbfrtsrxqckqrhgvz.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRiaHJiZnJ0c3J4cWNrcXJoZ3Z6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NjQ4MTIzNCwiZXhwIjoyMDgyMDU3MjM0fQ.GZ7s_CNT3_fJY9nND8RHh1mWSrSsZYzmqExsOHvf_eM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Contact form submission to Supabase
export async function saveContactToSupabase(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const { error } = await supabase
    .from('contacts')
    .insert([
      {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
        created_at: new Date().toISOString(),
      },
    ]);

  if (error) {
    throw error;
  }

  return { success: true };
}

// User profile operations
export async function saveUserToSupabase(data: {
  uid: string;
  email: string;
  name?: string;
  role?: string;
}) {
  const { data: result, error } = await supabase
    .from('users')
    .insert([
      {
        uid: data.uid,
        email: data.email,
        name: data.name,
        role: data.role,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) {
    throw error;
  }

  return result;
}

export async function getUserFromSupabase(uid: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('uid', uid)
    .single();

  if (error && error.code !== 'PGRST116') {
    // PGRST116 is "not found" error
    throw error;
  }

  return data;
}
