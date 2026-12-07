import { createClient } from '@supabase/supabase-js';

// These are public frontend settings. Never put a Supabase service_role key here.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-publishable-key';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
export const isSupabaseConfigured = Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const normalizeCambodiaPhone = (input: string): string => {
    const digits = input.replace(/[^0-9]/g, '');
    const nationalNumber = digits.startsWith('855')
        ? digits.slice(3)
        : digits.startsWith('0')
          ? digits.slice(1)
          : digits;

    if (!/^[0-9]{8,9}$/.test(nationalNumber)) {
        throw new Error('Enter a valid Cambodia mobile number (8–9 digits after +855).');
    }

    return `+855${nationalNumber}`;
};
