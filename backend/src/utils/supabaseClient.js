const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = process.env.Project_Url;
const supabaseKey = process.env.Service_Role_Key;

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
