/**
 * Name: Adrianne Shean Pacifico
 * Date: 4, 2026
 * Description
 * supabase connects the project to Supabase
 * it reads the Supabase project url and publishable key
 * it also creates a client using the user authorization header
 */

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(url, key);

export const supabaseAs = (authHeader: string) => 
  createClient(url, key, {
    global: {headers: {Authorization: authHeader}}
  });
