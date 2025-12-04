import { createClient } from "@supabase/supabase-js";

// Supabase configuration
const supabaseUrl = "https://sdlbqjwaokzvjahawucc.supabase.co";
const supabaseKey = "sb_publishable_ihdUnhJVMUM3g35fw8s8OQ_39LNPtXA";

export const supabase = createClient(supabaseUrl, supabaseKey);
