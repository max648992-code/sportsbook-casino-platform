import { lazy } from 'react';
import MainLayout from 'layouts/HomeLayout';
import Loadable from 'components/Loadable';

const PlayCenter = Loadable(lazy(() => import('pages/play-center')));
const SecurityPage = Loadable(lazy(() => import('pages/settings/security')));
const PreferencesPage = Loadable(lazy(() => import('pages/settings/preferences')));
const PersonalVerification = Loadable(lazy(() => import('pages/settings/personal-verification')));
const AccountInfoPage = Loadable(lazy(() => import('pages/settings/account-info')));
const SettingPage = Loadable(lazy(() => import('pages/settings')));
const HelpCenter = Loadable(lazy(() => import('pages/help-center')));

export const mainRoutes = [
    {
        path: '/',
        element: <MainLayout />,
        children: [
            { path: '', element: <PlayCenter /> },
            { path: 'sports', element: <PlayCenter /> },
            { path: 'sports/game/:product_code/:currency', element: <PlayCenter /> },
            { path: 'casino', element: <PlayCenter /> },
            { path: 'casino/:gameType', element: <PlayCenter /> },
            { path: 'game/:gameCode', element: <PlayCenter /> },
            { path: 'ag-game/:gameCode', element: <PlayCenter /> },
            { path: 'gamelist/:gameType', element: <PlayCenter /> },
            { path: 'wallet', element: <PlayCenter /> },
            { path: 'wallet/*', element: <PlayCenter /> },
            { path: 'vip', element: <PlayCenter /> },
            { path: 'bonus', element: <PlayCenter /> },
            { path: 'bonus/:id', element: <PlayCenter /> },
            { path: 'affiliate/:tab', element: <PlayCenter /> },
            {
                path: 'settings',
                element: <SettingPage />,
                children: [
                    { path: 'account-info', element: <AccountInfoPage /> },
                    { path: 'security', element: <SecurityPage /> },
                    { path: 'preferences', element: <PreferencesPage /> },
                    { path: 'verification', element: <PersonalVerification /> }
                ]
            },
            { path: 'help-center', element: <HelpCenter /> }
        ]
    },
    { path: '/sports/game/*', element: <PlayCenter /> }
];
