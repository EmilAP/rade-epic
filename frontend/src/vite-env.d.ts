/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_URL: string;
  readonly VITE_EPIC_CLIENT_ID: string;
  readonly VITE_EPIC_FHIR_BASE_URL: string;
  readonly VITE_EPIC_REDIRECT_URI: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
