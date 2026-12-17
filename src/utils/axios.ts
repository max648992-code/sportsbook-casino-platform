import axios from 'axios';
// config
import { HOST_API_KEY } from 'config';

// The sportsbook API is a separate trusted server. Never fall back to same-origin
// relative requests when it is missing: that can make an unconfigured frontend
// appear to call an API that does not exist.
const apiConfigured = Boolean(HOST_API_KEY && HOST_API_KEY.trim());
const axiosInstance = axios.create({
    ...(apiConfigured ? { baseURL: HOST_API_KEY } : {}),
    timeout: 15000
});

const restrictedPlatformPrefixes = [
    '/api/casino',
    '/api/sport',
    '/api/withdraw',
    '/api/deposit',
    '/api/nowpay',
    '/api/ag-pay',
    '/api/gs-pay',
    '/api/player/balance',
    '/api/player/deposit',
    '/api/player/withdraw',
    '/api/player/transaction',
    '/api/player/my-games',
    '/api/player/statistics',
    '/api/player/bonus'
];

axiosInstance.interceptors.request.use((config) => {
    const requestPath = (config.url || '').split('?')[0];
    if (restrictedPlatformPrefixes.some((prefix) => requestPath === prefix || requestPath.startsWith(`${prefix}/`))) {
        return Promise.reject(
            new Error('This gaming or money-movement service is disabled. Do not enable online wagering or customer-fund transactions without written legal clearance and authorized providers for the operating jurisdiction.')
        );
    }

    if (!apiConfigured) {
        return Promise.reject(
            new Error('Platform services are not connected. Configure VITE_LOCAL_HOST_API or VITE_HOST_API with your trusted backend HTTPS URL.')
        );
    }

    if (import.meta.env.MODE === 'production') {
        try {
            const target = new URL(config.url || '', HOST_API_KEY);
            if (target.protocol !== 'https:') {
                return Promise.reject(new Error('Platform API must use HTTPS in production.'));
            }
        } catch {
            return Promise.reject(new Error('Platform API URL is invalid.'));
        }
    }

    return config;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject((error.response && error.response.data) || error)
);

export default axiosInstance;

export const ASSETS = (name: string) => (name && apiConfigured ? `${HOST_API_KEY}/${name}` : '');
