import { useEffect } from 'react';
import { toast } from 'sonner';

import useAuthStore from '../stores/auth.store';
import { getMe } from '../services/auth.service';

const useAuth = () => {
  const initialized = useAuthStore((state) => state.initialized);
  const user = useAuthStore((state) => state.user);
  const setInitialized = useAuthStore((state) => state.setInitialized);
  const setUser = useAuthStore((state) => state.setUser);

  const checkAuth = async () => {
    try {
      const res = await getMe();
      setUser(res.data);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
      setUser(null);
    } finally {
      setInitialized(true);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return { initialized, user };
};

export default useAuth;
