import { memo, useMemo } from 'react';
import { useRouter } from 'routes/hook';
import { useTranslate } from 'locales';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { ExploreIcon, MenuIcon } from 'icons';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import SettingsIcon from '@mui/icons-material/Settings';

const StyledBottomNavigation = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    borderTopLeftRadius: Number(theme.shape.borderRadius) * 2,
    borderTopRightRadius: Number(theme.shape.borderRadius) * 2,
    zIndex: 1300,
    backgroundColor: theme.palette.background.layer2,
    boxShadow: theme.shadows[3],
    padding: theme.spacing(0.5, 0)
}));

const TabLabel = styled(Typography)(({ theme }) => ({
    marginTop: theme.spacing(0.5),
    fontSize: '0.75rem',
    fontWeight: 800
}));

const TabItem = styled(Stack)(({ theme }) => ({
    flex: 1,
    alignItems: 'center',
    cursor: 'pointer',
    padding: theme.spacing(0.5),
    color: theme.palette.text.secondary,
    '&:hover': {
        color: theme.palette.primary.main
    }
}));

const tabs = [
    { label: 'menu' },
    { label: 'play_center', path: '/' },
    { label: 'helpCenter', path: '/help-center' },
    { label: 'global_settings', path: '/settings/preferences' }
];

const Tabbar = ({ navStatus, onHandleNav }: { navStatus: boolean; onHandleNav: VoidFunction }) => {
    const { t } = useTranslate();
    const router = useRouter();

    const activeTab = useMemo(() => {
        if (navStatus) return 'menu';
        const pathname = window.location.pathname;
        if (pathname === '/') return 'play_center';
        return tabs.find((tab) => tab.path && tab.path !== '/' && pathname.startsWith(tab.path))?.label || '';
    }, [navStatus]);

    return (
        <StyledBottomNavigation>
            <Stack direction="row" spacing={0} sx={{ width: 1 }}>
                <TabItem direction="column" justifyContent="center" onClick={onHandleNav}>
                    <MenuIcon sx={{ color: activeTab === 'menu' ? 'primary.main' : 'text.secondary' }} />
                    <TabLabel sx={{ color: activeTab === 'menu' ? 'primary.main' : 'text.secondary' }}>
                        {t('menu')}
                    </TabLabel>
                </TabItem>
                <TabItem direction="column" justifyContent="center" onClick={() => router.push('/')}>
                    <ExploreIcon sx={{ color: activeTab === 'play_center' ? 'primary.main' : 'text.secondary' }} />
                    <TabLabel sx={{ color: activeTab === 'play_center' ? 'primary.main' : 'text.secondary' }}>
                        {t('play_center')}
                    </TabLabel>
                </TabItem>
                <TabItem direction="column" justifyContent="center" onClick={() => router.push('/help-center')}>
                    <HelpOutlineIcon sx={{ color: activeTab === 'helpCenter' ? 'primary.main' : 'text.secondary' }} />
                    <TabLabel sx={{ color: activeTab === 'helpCenter' ? 'primary.main' : 'text.secondary' }}>
                        {t('helpCenter')}
                    </TabLabel>
                </TabItem>
                <TabItem direction="column" justifyContent="center" onClick={() => router.push('/settings/preferences')}>
                    <SettingsIcon sx={{ color: activeTab === 'global_settings' ? 'primary.main' : 'text.secondary' }} />
                    <TabLabel sx={{ color: activeTab === 'global_settings' ? 'primary.main' : 'text.secondary' }}>
                        {t('global_settings')}
                    </TabLabel>
                </TabItem>
            </Stack>
        </StyledBottomNavigation>
    );
};

export default memo(Tabbar);
