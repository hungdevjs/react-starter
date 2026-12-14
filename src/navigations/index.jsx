import SplashScreen from '../components/SplashScreen';
import MainRoutes from './MainRoutes';
import AuthRoutes from './AuthRoutes';
import useAuth from '../hooks/useAuth';
import useAuthStore from '../stores/auth.store';

const Navigations = () => {
  const initialized = useAuthStore((state) => state.initialized);
  const user = useAuthStore((state) => state.user);

  useAuth();

  if (!initialized) return <SplashScreen />;

  if (!user) return <AuthRoutes />;

  return <MainRoutes />;
};

export default Navigations;
