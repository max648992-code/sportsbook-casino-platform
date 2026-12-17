import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import CloseIcon from '@mui/icons-material/Close';
import { Stack, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useSettingsContext } from 'components/settings';
import { useTranslate } from 'locales';

const CloseButton = styled(Button)(({ theme }) => ({
    minWidth: 32,
    width: 32,
    height: 32,
    padding: 0,
    backgroundColor: theme.palette.background.layer1
}));

const ForgotPasswordModal = () => {
    const { onToggleModal } = useSettingsContext();
    const { t } = useTranslate();

    return (
        <Stack sx={{ height: '100%' }}>
            <Stack sx={{ p: '20px 24px', gap: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: 18, fontWeight: 800 }}>{t('password_recovery_title')}</Typography>
                    <CloseButton onClick={() => onToggleModal('')}>
                        <CloseIcon sx={{ fontSize: 16 }} />
                    </CloseButton>
                </Stack>
                <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
                    {t('password_recovery_help')}
                </Typography>
                <Stack direction="row" alignItems="center" justifyContent="center" sx={{ gap: 1, cursor: 'pointer' }} onClick={() => onToggleModal('SIGNIN')}>
                    <ArrowBackIosNewIcon sx={{ fontSize: 14 }} />
                    <Typography sx={{ color: 'text.primary', fontSize: 14, fontWeight: 600 }}>{t('back_to_login')}</Typography>
                </Stack>
            </Stack>
        </Stack>
    );
};

export default ForgotPasswordModal;
