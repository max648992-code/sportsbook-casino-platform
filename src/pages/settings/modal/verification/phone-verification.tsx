import PhoneIcon from '@mui/icons-material/Phone';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAuth } from 'hooks/use-auth-context';
import { useTranslate } from 'locales';

const StyledPhoneIcon = styled(PhoneIcon)(({ theme }) => ({
    width: 32,
    height: 32,
    color: theme.palette.text.secondary
}));

const PhoneVerification = () => {
    const { t } = useTranslate();
    const { user } = useAuth();

    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, pt: 1 }}>
            <StyledPhoneIcon />
            <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.125rem', textAlign: 'center' }}>
                {t('phone_verification')}
            </Typography>
            <Typography variant="body2" sx={{ px: 2, fontWeight: 600, textAlign: 'center', color: 'text.secondary' }}>
                {user?.phone || ''}
            </Typography>
            <Typography variant="body2" sx={{ px: 2, textAlign: 'center', color: 'text.secondary' }}>
                Your Cambodia phone number is used for sign-in. Changing it is unavailable because SMS verification is not enabled.
            </Typography>
        </Box>
    );
};

export default PhoneVerification;
