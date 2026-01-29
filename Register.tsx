import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to login with register tab
    navigate('/login');
  }, [navigate]);

  return null;
}
