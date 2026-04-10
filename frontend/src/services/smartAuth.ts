/**
 * SMART-on-FHIR authorization.
 *
 * Three modes:
 *   A) EHR launch  — iss + launch in URL → redirect to Epic authorize
 *   B) Callback    — code in URL          → complete token exchange
 *   C) Standalone  — nothing in URL       → initiate standalone OAuth to Epic
 *
 * In all redirect cases, authorize() navigates away and never returns.
 */

import FHIR from "fhirclient";
import type Client from "fhirclient/lib/Client";

const CLIENT_ID = import.meta.env.VITE_EPIC_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_EPIC_REDIRECT_URI;
const FHIR_BASE = import.meta.env.VITE_EPIC_FHIR_BASE_URL;
const SCOPES = "openid fhirUser";

export type SmartMode = "ehr-launch" | "callback" | "standalone" | "authenticated" | "error";

let _client: Client | null = null;
let _mode: SmartMode = "standalone";
let _error: string | null = null;
let _pending: Promise<Client | null> | null = null;

/**
 * Call once on app mount.
 * Returns the authenticated FHIR client, or null if a redirect is in progress.
 * Guarded against double-calls (React StrictMode fires effects twice in dev).
 */
export async function initSmartClient(): Promise<Client | null> {
  if (_client) return _client;
  if (_pending) return _pending;
  _pending = _initSmartClientInner();
  return _pending;
}

async function _initSmartClientInner(): Promise<Client | null> {

  const params = new URLSearchParams(window.location.search);

  // ── A) EHR launch ─────────────────────────────────────────────────────
  if (params.has("iss") && params.has("launch")) {
    _mode = "ehr-launch";
    console.log("SMART MODE: EHR launch");
    await FHIR.oauth2.authorize({
      clientId: CLIENT_ID,
      scope: SCOPES,
      redirectUri: REDIRECT_URI,
    });
    // authorize() redirects — execution stops here
    return null;
  }

  // ── B) Callback (code + state from OAuth redirect) ────────────────────
  if (params.has("code") && params.has("state")) {
    _mode = "callback";
    console.log("SMART MODE: CALLBACK");
    try {
      _client = await FHIR.oauth2.ready();
      _mode = "authenticated";
      console.log("SMART: Token exchange successful, client ready");
      return _client;
    } catch (err) {
      _mode = "error";
      _error = err instanceof Error ? err.message : String(err);
      console.error("SMART: Token exchange failed", err);
      return null;
    }
  }

  // ── C) Standalone — no launch context, initiate OAuth to Epic ─────────
  _mode = "standalone";
  console.log("SMART MODE: STANDALONE — initiating OAuth to Epic sandbox");
  try {
    await FHIR.oauth2.authorize({
      clientId: CLIENT_ID,
      scope: SCOPES,
      redirectUri: REDIRECT_URI,
      iss: FHIR_BASE,
      // In standalone mode fhirclient needs the FHIR server URL as both iss
      // and the audience so it can discover the authorize/token endpoints.
    });
  } catch (err) {
    _mode = "error";
    _error = err instanceof Error ? err.message : String(err);
    console.error("SMART: Standalone authorize failed", err);
  }
  // authorize() redirects — execution stops here in the success case
  return null;
}

export function getSmartClient(): Client | null {
  return _client;
}

export function getSmartMode(): SmartMode {
  return _mode;
}

export function getSmartError(): string | null {
  return _error;
}
