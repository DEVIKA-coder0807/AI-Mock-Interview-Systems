import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useAuthRedirect = (isAuthenticated) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);
};
