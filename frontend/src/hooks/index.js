import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
export const useAuthCheck = () => {
    const { isLoaded, isSignedIn, user } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        if (isLoaded && !isSignedIn) {
            navigate('/');
        }
    }, [isLoaded, isSignedIn, navigate]);
    return { isLoaded, isSignedIn, user };
};
export const useAsync = (asyncFunction, immediate = true) => {
    const [status, setStatus] = useState('idle');
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const execute = async () => {
        setStatus('pending');
        try {
            const response = await asyncFunction();
            setData(response);
            setStatus('success');
            return response;
        }
        catch (err) {
            setError(err);
            setStatus('error');
        }
    };
    useEffect(() => {
        if (immediate) {
            execute();
        }
    }, [immediate]);
    return { execute, status, data, error };
};
