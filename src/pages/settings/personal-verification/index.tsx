import { Alert, Box, Typography } from '@mui/material';
import { useTranslate } from 'locales';

const PersonalVerification = () => {
    const { t } = useTranslate();

    return (
        <Box sx={{ p: { xs: 2, sm: 3 }, bgcolor: 'background.layer4', borderRadius: 2 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', pb: 2, mb: 2 }}>
                <Typography fontWeight="bold" sx={{ fontSize: 16 }}>
                    {t('personal_verification')}
                </Typography>
            </Box>
            <Alert severity="info">
                {t('verification_notice')}
            </Alert>
        </Box>
    );
};

export default PersonalVerification;
