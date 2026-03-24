import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fuwsgxlekonryvznkxif.supabase.co';
const supabaseKey = 'sb_secret_kZlZ-cZdkuUVnR5-1qVF0w_Z9WUXR3H';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
  const tables = ['Scout & Sender Agents', 'Follow-up', 'Booked calls'];
  
  for (const table of tables) {
    console.log(`\n--- ${table} ---`);
    const { data, error } = await supabase.from(table).select('*').limit(1);
    if (error) {
      console.error(`Error fetching ${table}:`, error.message);
    } else {
      console.log(JSON.stringify(data, null, 2));
    }
  }
}

checkData();
