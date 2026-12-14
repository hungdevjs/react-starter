import { Routes, Route, Navigate } from 'react-router-dom';

import Login from '../pages/Login';

const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="/login" component={Login} />
      <Route path="/*" component={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AuthRoutes;
