import SplashScreen from '../components/SplashScreen';
import MainRoutes from './MainRoutes';
import AuthRoutes from './AuthRoutes';
import useAuth from '../hooks/useAuth';

const Navigations = () => {
  const { initialized, user } = useAuth();

  if (!initialized) return <SplashScreen />;

  if (!user) return <AuthRoutes />;

  return <MainRoutes />;
};

export default Navigations;
