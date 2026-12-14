import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home';

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" component={Home} />
      <Route path="/*" component={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default MainRoutes;
