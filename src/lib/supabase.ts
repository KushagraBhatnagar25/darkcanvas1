import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Test function to verify connection
export async function testSupabaseConnection() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error('Supabase connection error:', error);
      return false;
    }
    console.log('Supabase connection successful:', data);
    return true;
  } catch (error) {
    console.error('Supabase connection error:', error);
    return false;
  }
}

// Export types for better TypeScript support
export type Database = {
  public: {
    Tables: {
      // Add your table types here
      // Example:
      // profiles: {
      //   Row: {
      //     id: string
      //     created_at: string
      //     username: string
      //   }
      //   Insert: {
      //     id?: string
      //     created_at?: string
      //     username: string
      //   }
      //   Update: {
      //     id?: string
      //     created_at?: string
      //     username?: string
      //   }
      // }
    }
  }
} 