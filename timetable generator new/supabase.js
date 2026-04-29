const SUPABASE_URL = "https://hdclznnvzbkgsiltwywy.supabase.co";

const SUPABASE_ANON_KEY =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhkY2x6bm52emJrZ3NpbHR3eXd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2ODM4NTcsImV4cCI6MjA4NzI1OTg1N30.-qEXmnFdAqQagtimyg0T3GaPGFBv5i9f5XIRsIN9Trk";

// get createClient from supabase library
const { createClient } = window.supabase;

// create client
window.db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);