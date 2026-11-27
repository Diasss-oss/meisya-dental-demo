
// ======================================
// KONFIGURASI DATABASE MEISYA DENTAL
// ======================================

// Masukkan Project URL Supabase
const SUPABASE_URL = "https://tzsddafoaaaasjzswzkr.supabase.co";

// Masukkan Publishable Key
const SUPABASE_KEY = "sb_publishable_rrLNbs6WEDQoLFFP_pTUaQ_ZtJE0UH7";

// Membuat koneksi database
window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase berhasil dimuat!");
