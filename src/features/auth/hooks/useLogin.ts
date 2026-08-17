import { useState } from 'react';

import { useAuth } from '@/src/providers/AuthProvider';

import type { LoginCredentials } from '../types/auth.types';

export function useLogin() {
const { login } = useAuth();

const [isSubmitting, setIsSubmitting] = useState(false);
const [error, setError] = useState<string | null>(null);

const handleLogin = async (
  credentials: LoginCredentials
): Promise<void> => {
try {
setIsSubmitting(true);
setError(null);

await login(credentials);
} catch {
setError('Unable to log in. Check your credentials.');
} finally {
setIsSubmitting(false);
}
};

return {
error,
isSubmitting,
handleLogin,
};
}