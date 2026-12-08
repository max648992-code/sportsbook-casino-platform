import * as Yup from 'yup';
import { useTranslate } from 'locales';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { IconButton, Stack, Typography } from '@mui/material';
import ColorButton from 'components/ColorButton';
import { useSnackbar } from 'components/snackbar';
import FormProvider from 'components/hook-form/form-provider';
import RHFTextField from 'components/hook-form/rhf-text-field';
import { RHFCheckbox } from 'components/hook-form/rhf-checkbox';
import { useSettingsContext } from 'components/settings';
import { useAuth } from 'hooks/use-auth-context';
import { useSelector } from 'store/store';
import { CloseButton } from '../component';

type FormValuesProps = {
    phone: string;
    password: string;
    agreeTerms: boolean;
};

const SignUpModal = () => {
    const { register } = useAuth();
    const { currencies } = useSelector((state) => state.setting);
    const { t } = useTranslate();
    const { enqueueSnackbar } = useSnackbar();
    const { onToggleModal } = useSettingsContext();
    const [showPassword, setShowPassword] = useState(false);

    const RegisterSchema = Yup.object().shape({
        phone: Yup.string().required('Cambodia phone number is required'),
        password: Yup.string().required(t('auth.passwordRequired')).min(8, 'Password must be at least 8 characters'),
        agreeTerms: Yup.boolean().oneOf([true], t('auth.aggrementRequired')).required(t('auth.aggrementRequired'))
    });

    const defaultValues = useMemo(
        () => ({ phone: '', password: '', agreeTerms: false }),
        []
    );

    const methods = useForm<FormValuesProps>({
        resolver: yupResolver(RegisterSchema),
        defaultValues
    });

    const {
        reset,
        handleSubmit,
        formState: { isSubmitting }
    } = methods;

    const onSubmit = async (data: FormValuesProps) => {
        try {
            const inviteCode = localStorage.getItem('betthrob-r') || '';
            await register({
                phone: data.phone,
                password: data.password,
                currencyId: currencies?.[0]?._id,
                inviteCode
            });
            localStorage.removeItem('betthrob-r');
            enqueueSnackbar('Account created successfully!', { variant: 'success' });
            onToggleModal('');
        } catch (error: any) {
            enqueueSnackbar(
                typeof error === 'string' ? error : error.message || 'Something went wrong! Please try again',
                { variant: 'error' }
            );
        }
    };

    useEffect(() => {
        reset(defaultValues);
    }, [defaultValues, reset]);

    return (
        <Stack sx={{ position: { sm: 'relative' }, height: '100%', justifyContent: 'space-between', pb: 3 }}>
            <Stack direction="column" sx={{ p: { xs: '0px 14px', sm: '20px 24px' }, gap: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: '1.75rem' }}>
                        {t('auth.signUp')}
                    </Typography>
                    <CloseButton
                        sx={{
                            top: { xs: 15, sm: 'auto' },
                            right: { xs: 15, sm: 'auto' },
                            position: { xs: 'absolute', sm: 'relative' }
                        }}
                        onClick={() => onToggleModal('')}
                    >
                        <CloseIcon sx={{ fontSize: 16 }} />
                    </CloseButton>
                </Stack>

                <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
                    <Stack spacing={2}>
                        <RHFTextField
                            size="small"
                            name="phone"
                            placeholder="Cambodia phone number (+855)"
                            type="tel"
                            inputProps={{ inputMode: 'tel', autoComplete: 'tel' }}
                        />
                        <RHFTextField
                            size="small"
                            name="password"
                            placeholder={t('auth.password')}
                            type={showPassword ? 'text' : 'password'}
                            InputProps={{
                                endAdornment: (
                                    <IconButton
                                        onClick={() => setShowPassword(!showPassword)}
                                        edge="end"
                                        sx={{ mr: '0px', color: '#637381' }}
                                    >
                                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                    </IconButton>
                                )
                            }}
                        />
                        <RHFCheckbox
                            name="agreeTerms"
                            label={
                                <Typography sx={{ color: 'text.secondary', fontSize: 14, fontWeight: 600 }}>
                                    {t('auth.agreeTerms')}
                                </Typography>
                            }
                        />
                        <ColorButton
                            loading={isSubmitting}
                            type="submit"
                            sx={{ width: '100%', height: '2.5rem', fontSize: 14, fontWeight: 600 }}
                        >
                            {t('auth.signUp')}
                        </ColorButton>
                        <Typography sx={{ color: 'text.primary', fontSize: 14, fontWeight: 600 }}>
                            {t('auth.haveAccount')}{' '}
                            <Typography
                                component="span"
                                variant="inherit"
                                sx={{ color: 'primary.main', cursor: 'pointer' }}
                                onClick={() => onToggleModal('SIGNIN')}
                            >
                                {t('auth.signIn')}
                            </Typography>
                        </Typography>
                    </Stack>
                </FormProvider>
            </Stack>
        </Stack>
    );
};

export default SignUpModal;
