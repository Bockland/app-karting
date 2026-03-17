import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from '@/store/auth/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!token,
    login: (credentials) => dispatch(login(credentials)),
    logout: () => dispatch(logout()),
  };
};
