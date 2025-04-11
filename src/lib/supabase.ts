import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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