import React, { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { supabase, isSupabaseConfigured, normalizeCambodiaPhone } from 'lib/supabase';
import { setSession } from 'utils/auth';
import {
    languageAction,
    loginAction,
    logoutAction,
    updateStakesAction,
    updateUserAction
} from 'store/slices/auth';
import { updateDeafultData, updateRecommendGames } from 'store/slices/setting';
import { casinoApi } from 'api/casino.api';
import { settingApi } from 'api/setting.api';
import { AuthContext, RegisterValue } from './auth-context';

type AuthProviderProps = {
    children: React.ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
    const dispatch = useDispatch();
    const store = useSelector((state: any) => state.auth);

    const loadSiteSetting = async () => {
        try {
            const data = await settingApi.getDefaulData();
            dispatch(updateDeafultData(data));
        } catch {
            // Public game settings require the platform API, which may be configured later.
        }
    };

    const loadRecommendGames = async () => {
        try {
            const data = await casinoApi.getRecommendGames();
            dispatch(updateRecommendGames(data));
        } catch {
            // Game catalog requires the platform API.
        }
    };

    const syncPlayerProfile = async (authUser: any) => {
        const { data: profile, error } = await supabase
            .from('profiles')
            .select('user_id, phone, display_name, avatar_url, currency_id, created_at')
            .eq('user_id', authUser.id)
            .maybeSingle();
        if (error) throw error;

        const user = {
            ...authUser.user_metadata,
            id: authUser.id,
            _id: authUser.id,
            phone: authUser.phone,
            username: profile?.display_name || authUser.user_metadata?.display_name || '',
            avatar: profile?.avatar_url || '',
            currencyId: profile?.currency_id || authUser.user_metadata?.currencyId || null,
            createdAt: profile?.created_at || authUser.created_at
        };
        return user;
    };

    const initialize = useCallback(async () => {
        try {
            void loadSiteSetting();
            void loadRecommendGames();
            dispatch(languageAction(localStorage.getItem('i18nextLng') || localStorage.getItem('lang') || 'en'));

            if (!isSupabaseConfigured) {
                setSession(null);
                dispatch(logoutAction());
                return;
            }

            const { data, error } = await supabase.auth.getSession();
            if (error) throw error;

            const session = data.session;
            if (session?.access_token && session.user) {
                setSession(session.access_token);
                const user = await syncPlayerProfile(session.user);
                dispatch(loginAction({ accessToken: session.access_token, user }));
            } else {
                setSession(null);
                dispatch(logoutAction());
            }
        } catch (error) {
            console.error('Authentication initialization failed:', error);
            setSession(null);
            dispatch(logoutAction());
        }
    }, [dispatch]);

    useEffect(() => {
        void initialize();
    }, [initialize]);

    const login = useCallback(
        async (phone: string, password: string, _remember: boolean) => {
            if (!isSupabaseConfigured) {
                throw new Error('Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.');
            }

            const normalizedPhone = normalizeCambodiaPhone(phone);
            const { data, error } = await supabase.auth.signInWithPassword({
                phone: normalizedPhone,
                password
            });
            if (error) throw error;
            if (!data.session || !data.user) {
                throw new Error('Login did not return a session. Check the Supabase Phone provider settings.');
            }

            setSession(data.session.access_token);
            const user = await syncPlayerProfile(data.user);
            dispatch(loginAction({ accessToken: data.session.access_token, user }));
        },
        [dispatch]
    );

    const register = useCallback(
        async (registerValue: RegisterValue) => {
            if (!isSupabaseConfigured) {
                throw new Error('Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.');
            }

            const phone = normalizeCambodiaPhone(registerValue.phone);
            const { data, error } = await supabase.auth.signUp({
                phone,
                password: registerValue.password,
                options: {
                    data: {
                        currencyId: registerValue.currencyId || null,
                        inviteCode: registerValue.inviteCode || ''
                    }
                }
            });
            if (error) throw error;
            if (!data.session || !data.user) {
                throw new Error('No login session was created. In Supabase, disable Phone confirmations to use registration without SMS.');
            }

            setSession(data.session.access_token);
            const user = await syncPlayerProfile(data.user);
            dispatch(loginAction({ accessToken: data.session.access_token, user }));
        },
        [dispatch]
    );

    const setLanguage = useCallback(
        async (value: string) => {
            dispatch(languageAction(value));
        },
        [dispatch]
    );

    const updateStakes = useCallback(
        async (stakes: { name: string; value: number }[]) => {
            dispatch(updateStakesAction(stakes));
        },
        [dispatch]
    );

    const updatePreferenceData = useCallback(async (_name: string, _value: any) => {
        // Preferences will be persisted when the platform API is connected.
    }, []);

    const updateUser = useCallback(
        async (params: any) => {
            const currentUser = store.user;
            if (!currentUser?.id) throw new Error('Please sign in again before updating your profile.');

            const updates: { display_name?: string; avatar_url?: string } = {};
            if (typeof params.username === 'string') updates.display_name = params.username.trim();
            if (typeof params.display_name === 'string') updates.display_name = params.display_name.trim();
            if (typeof params.avatar_url === 'string') updates.avatar_url = params.avatar_url;

            if (Object.keys(updates).length === 0) return;
            const { data, error } = await supabase
                .from('profiles')
                .update(updates)
                .eq('user_id', currentUser.id)
                .select('display_name, avatar_url')
                .single();
            if (error) throw error;

            dispatch(updateUserAction({
                ...(data.display_name !== null ? { username: data.display_name } : {}),
                ...(data.avatar_url !== null ? { avatar: data.avatar_url } : {})
            }));
        },
        [dispatch, store.user]
    );

    const logout = useCallback(async () => {
        try {
            await supabase.auth.signOut();
        } finally {
            setSession(null);
            dispatch(logoutAction());
            window.location.href = '/';
        }
    }, [dispatch]);

    const memoizedValue = useMemo(
        () => ({
            authLoading: store.authLoading,
            accessToken: store.accessToken,
            user: store.user,
            currencies: store.currencies,
            cryptoCurrencies: store.cryptoCurrencies,
            preference: store.preference,
            blockList: store.blockList,
            language: store.language,
            disabledMatch: store.disabledMatch,
            stakes: store.stakes,
            isLogined: store.isLogined,
            login,
            register,
            logout,
            updateUser,
            setLanguage,
            updatePreferenceData,
            updateStakes
        }),
        [store, login, logout, register, updateUser, updateStakes, setLanguage, updatePreferenceData]
    );

    return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
