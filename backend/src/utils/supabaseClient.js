const { createClient } = require('@supabase/supabase-js');

// Server-side only. The service role key bypasses Row Level Security, so it
// must never be exposed to the browser or committed to the repo.
// The older variable names (Project_Url / Service_Role_Key) still work.
const supabaseUrl = process.env.SUPABASE_URL || process.env.Project_Url;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.Service_Role_Key;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Copy backend/.env.example to backend/.env and fill them in.');
}

const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
});

module.exports = supabase;
