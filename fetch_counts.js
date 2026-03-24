import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = 'https://fuwsgxlekonryvznkxif.supabase.co';
const supabaseKey = 'sb_secret_kZlZ-cZdkuUVnR5-1qVF0w_Z9WUXR3H';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
  const tables = ['Scout & Sender Agents', 'Follow-up', 'Booked calls'];
  const results = {};
  
  for (const table of tables) {
    const { count, error: countError } = await supabase.from(table).select('*', { count: 'exact', head: true });
    const { data: sampleData, error: sampleError } = await supabase.from(table).select('*').limit(3);
    results[table] = {
      count: count || 0,
      sample: sampleData || []
    };
  }
  
  fs.writeFileSync('db_info.json', JSON.stringify(results, null, 2));
  console.log('Results written to db_info.json');
}

checkData();
