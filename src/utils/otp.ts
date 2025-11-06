import { supabase } from "../lib/supabaseClient";

// Generate a 6-digit code like 482193
export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Store OTP in DB with 10-min expiry
export async function createAndStoreOtp(
  contact: string,
  channel: "mobile" | "email",
  purpose = "contact_verification"
) {
  const code = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  const { error } = await supabase.from("otp_codes").insert([
    {
      contact,
      channel,
      code,
      purpose,
      expires_at: expiresAt,
    },
  ]);

  if (error) throw error;

  // Development simulation (in production use real SMS or email service)
  console.log(`[DEV] OTP sent to ${channel}:${contact} -> ${code}`);

  return { code, expiresAt };
}

// Verify OTP (valid, not expired, not used)
export async function verifyOtp(
  contact: string,
  code: string,
  purpose = "contact_verification"
) {
  const { data, error } = await supabase
    .from("otp_codes")
    .select("*")
    .eq("contact", contact)
    .eq("code", code)
    .eq("purpose", purpose)
    .eq("consumed", false)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return { ok: false, reason: "not_found" };

  const now = new Date();
  const expires = new Date(data.expires_at);
  if (now > expires) {
    return { ok: false, reason: "expired" };
  }

  // Mark OTP as used
  const { error: updateError } = await supabase
    .from("otp_codes")
    .update({ consumed: true })
    .eq("id", data.id);

  if (updateError) throw updateError;

  return { ok: true };
}
