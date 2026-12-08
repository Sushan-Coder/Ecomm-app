import { createAuthProvider } from 'react-token-auth';

const API_URL = import.meta.env.VITE_API_URL || '';

export const { useAuth, authFetch, login, logout } =
    createAuthProvider({
        accessTokenKey: 'accessToken',
        onUpdateToken: (token) =>
            fetch(`${API_URL}/auth/refresh`, {
                method: 'POST',
                body: token.refresh_token
            })
            .then(r => r.json())
    });