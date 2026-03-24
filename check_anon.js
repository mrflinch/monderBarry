import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fuwsgxlekonryvznkxif.supabase.co';
const anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1d3NneGxla29ucnl2em5reGlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwNzc2MzAsImV4cCI6MjA4OTY1MzYzMH0.FT6g1z5XR-cOdoRu890Cr4KquNmeW2kG-QmsRPYlq_4';
const supabase = createClient(supabaseUrl, anonKey);

async function checkAnon() {
  const table = 'Scout & Sender Agents';
  console.log(`Checking ${table} with ANON key...`);
  const { data, error } = await supabase.from(table).select('*').limit(1);
  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('Data returned:', data);
  }
}

checkAnon();
