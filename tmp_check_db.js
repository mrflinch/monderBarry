import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = 'https://fuwsgxlekonryvznkxif.supabase.co';
const supabaseKey = 'sb_secret_kZlZ-cZdkuUVnR5-1qVF0w_Z9WUXR3H';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTables() {
  const result = { all_tables: [], details: {} };
  
  try {
    // Try to get all tables from a different view if information_schema is restricted
    // Actually, let's try to just fetch the OpenAPI spec which is public-ish with the key
    const response = await fetch(`${supabaseUrl}/rest/v1/?apikey=${supabaseKey}`);
    const spec = await response.json();
    result.all_tables = Object.keys(spec.definitions || {});
    result.spec = spec;
  } catch (e) {
    result.error = e.message;
  }
  
  fs.writeFileSync('db_info.json', JSON.stringify(result, null, 2));
  console.log('Done.');
}

checkTables();
