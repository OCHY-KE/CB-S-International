

import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://cccevikzhxeyxsjvomzg.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_ECHPz9YnGb4huHTA64D44w_NznEIJQt'

export const supabase = createClient(supabaseUrl, supabaseKey)
