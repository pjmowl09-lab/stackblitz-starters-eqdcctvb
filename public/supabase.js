import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm"

const supabaseUrl = "https://hvzperqklzbieoffjkhs.supabase.co"

const supabaseKey =
"sb_publishable_zhW7b-dXpWyIoLyDtlwq7Q_zczKhdPk"

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)