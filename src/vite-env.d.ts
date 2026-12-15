/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GTM_ID?: string;
  readonly VITE_ADS_WHATSAPP_SEND_TO?: string;
  readonly VITE_ADS_PHONE_SEND_TO?: string;
  readonly PUBLIC_ROLLBAR_ENABLED?: string;
  readonly PUBLIC_ROLLBAR_CLIENT_TOKEN?: string;
  readonly PUBLIC_ROLLBAR_ENVIRONMENT?: string;
  readonly PUBLIC_ROLLBAR_CODE_VERSION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
