import { getToken } from './adminAuth';

// Kundenstimmen ueber die Server-Funktion admin-testimonials speichern (02.12.2026).
// Die Tabelle testimonials ist fuer den Browser nur lesbar; die Funktion prueft das Admin-Login.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

export async function stimmenAktion<T = Record<string, unknown>>(payload: Record<string, unknown>): Promise<T> {
  const token = getToken();
  if (!token) throw new Error('Keine Anmeldung gefunden. Bitte neu einloggen.');
  let response: Response;
  try {
    response = await fetch(`${SUPABASE_URL}/functions/v1/admin-testimonials`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Server-Funktion „admin-testimonials“ nicht erreichbar.');
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'Aktion fehlgeschlagen.');
  return result as T;
}
