const { createClient } = require("@supabase/supabase-js");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.resolve(__dirname, "../.env")
});

console.log("URL loaded:", !!process.env.SUPABASE_URL);
console.log("Key loaded:", !!process.env.SUPABASE_SECRET_KEY);
console.log("Key prefix:", process.env.SUPABASE_SECRET_KEY?.substring(0, 10));

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

module.exports = supabase;