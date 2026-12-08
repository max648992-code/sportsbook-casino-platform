interface ImportMetaEnv {
    readonly VITE_HOST_API: string;
    readonly VITE_LOCAL_HOST_API: string;
    readonly VITE_SUPABASE_URL: string;
    readonly VITE_SUPABASE_ANON_KEY: string;
    readonly MODE: string;
}
interface ImportMeta {
    readonly env: ImportMetaEnv;
}
