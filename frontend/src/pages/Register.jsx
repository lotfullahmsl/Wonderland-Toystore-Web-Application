import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to login page (which now includes register form)
        navigate('/login');
    }, [navigate]);

    return null;
};

export default Register;
