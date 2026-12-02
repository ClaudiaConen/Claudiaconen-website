import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as jose from "npm:jose@5";

// admin-testimonials (02.12.2026): Kundenstimmen im Admin (/admin/testimonials) speichern.
// Die Tabelle testimonials ist per RLS nur zum Lesen offen; das Admin-Login laeuft ueber ein eigenes JWT
// (wie admin-contacts / admin-member-student). Diese Funktion prueft das Admin-Login und schreibt mit dem
// Server-Schluessel. Aktionen: list, create, update, delete, reorder. "Verify JWT" ist AUS.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const JWT_SECRET = Deno.env.get("JWT_SECRET") || "your-secret-key-change-in-production";
const FELDER = ["name", "role", "vimeo_url", "thumbnail_path", "display_order", "is_active"];

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

async function verifyAdmin(req: Request, supabase: any) {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return { error: "Bitte neu einloggen.", status: 401 };
  try {
    const { payload } = await jose.jwtVerify(authHeader.replace("Bearer ", ""), new TextEncoder().encode(JWT_SECRET));
    const { data: adminUser } = await supabase.from("admin_users").select("is_active").eq("email", payload.email as string).maybeSingle();
    if (!adminUser || !adminUser.is_active) return { error: "Kein aktiver Admin.", status: 403 };
    return { payload };
  } catch {
    return { error: "Anmeldung abgelaufen – bitte neu einloggen.", status: 401 };
  }
}

function nurErlaubt(werte: Record<string, unknown> = {}) {
  const out: Record<string, unknown> = {};
  for (const k of FELDER) if (k in werte) out[k] = werte[k];
  return out;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (req.method !== "POST") return json(405, { error: "Nur POST erlaubt." });

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const auth = await verifyAdmin(req, supabase);
  if ((auth as any).error) return json((auth as any).status, { error: (auth as any).error });

  let body: any;
  try { body = await req.json(); } catch { return json(400, { error: "Ungültige Anfrage." }); }

  try {
    switch (body.action) {
      case "list": {
        const { data, error } = await supabase.from("testimonials").select("*").order("display_order", { ascending: true });
        if (error) throw error;
        return json(200, { testimonials: data ?? [] });
      }
      case "create": {
        const werte = nurErlaubt(body.values);
        if (!werte.name || !werte.role || !werte.vimeo_url) return json(400, { error: "Name, Rolle und Vimeo-Link sind Pflicht." });
        const { data, error } = await supabase.from("testimonials").insert({ is_active: true, ...werte }).select().single();
        if (error) throw error;
        return json(200, { testimonial: data });
      }
      case "update": {
        if (!body.id) return json(400, { error: "ID fehlt." });
        const { error } = await supabase.from("testimonials").update({ ...nurErlaubt(body.values), updated_at: new Date().toISOString() }).eq("id", body.id);
        if (error) throw error;
        return json(200, { ok: true });
      }
      case "delete": {
        if (!body.id) return json(400, { error: "ID fehlt." });
        const { data: alt } = await supabase.from("testimonials").select("thumbnail_path").eq("id", body.id).maybeSingle();
        if (alt?.thumbnail_path) await supabase.storage.from("testimonial-thumbnails").remove([alt.thumbnail_path]);
        const { error } = await supabase.from("testimonials").delete().eq("id", body.id);
        if (error) throw error;
        return json(200, { ok: true });
      }
      case "reorder": {
        const ids: string[] = Array.isArray(body.ids) ? body.ids : [];
        for (let i = 0; i < ids.length; i++) {
          const { error } = await supabase.from("testimonials").update({ display_order: i }).eq("id", ids[i]);
          if (error) throw error;
        }
        return json(200, { ok: true });
      }
      default:
        return json(400, { error: "Unbekannte Aktion." });
    }
  } catch (e) {
    console.error("admin-testimonials", e);
    return json(500, { error: e instanceof Error ? e.message : (e as any)?.message || "Serverfehler" });
  }
});
