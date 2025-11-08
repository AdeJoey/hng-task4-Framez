import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://eccwyhattkbpzqfzuqlt.supabase.co'; // Replace with your Project URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVjY3d5aGF0dGticHpxZnp1cWx0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2MjEwNTUsImV4cCI6MjA3ODE5NzA1NX0.2ZR0CLs2fMshq0rxZ9l2Tu6_uzK1kC9V3NxWnyf7GSU'; // Replace with your anon public key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);Y