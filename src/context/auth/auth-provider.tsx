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

    const initialize = useCallback(async () => {
        try {
            void loadSiteSetting();
            void loadRecommendGames();
            dispatch(languageAction(localStorage.getItem('lang') || 'en'));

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
                dispatch(
                    loginAction({
                        accessToken: session.access_token,
                        user: {
                            id: session.user.id,
                            phone: session.user.phone,
                            ...session.user.user_metadata
                        }
                    })
                );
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
            dispatch(
                loginAction({
                    accessToken: data.session.access_token,
                    user: { id: data.user.id, phone: data.user.phone, ...data.user.user_metadata }
                })
            );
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
            dispatch(
                loginAction({
                    accessToken: data.session.access_token,
                    user: { id: data.user.id, phone: data.user.phone, ...data.user.user_metadata }
                })
            );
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
            dispatch(updateUserAction(params));
        },
        [dispatch]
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
