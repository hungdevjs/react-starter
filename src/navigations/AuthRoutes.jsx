import { Routes, Route, Navigate } from 'react-router-dom';

import Login from '../pages/Login';

const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={Login} />
      <Route path="/*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AuthRoutes;
