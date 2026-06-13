import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import SessionPage from "../pages/SessionPage";

import MyBookingsPage from "../pages/MyBookingsPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/sessions"
            replace
          />
        }
      />

      <Route
        path="/sessions"
        element={<SessionPage />}
      />

      <Route
        path="/bookings"
        element={<MyBookingsPage />}
      />
    </Routes>
  );
};

export default AppRouter;