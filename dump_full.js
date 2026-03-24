import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = 'https://fuwsgxlekonryvznkxif.supabase.co';
const supabaseKey = 'sb_secret_kZlZ-cZdkuUVnR5-1qVF0w_Z9WUXR3H';
const supabase = createClient(supabaseUrl, supabaseKey);

async function dumpData() {
  const tables = ['Scout & Sender Agents', 'Follow-up', 'Booked calls'];
  const results = {};
  
  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*').limit(1);
    results[table] = {
      error: error ? error.message : null,
      data: data ? data[0] : null
    };
  }
  
  fs.writeFileSync('c:\\Users\\DELL\\Desktop\\Barry-Dashboard\\full_dump.json', JSON.stringify(results, null, 2));
  console.log('Dump completed to full_dump.json');
}

dumpData();
