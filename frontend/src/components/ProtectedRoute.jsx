import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const ProtectedRoute = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    let active = true;
    axios.get("/profile")
      .then(({ data }) => {
        if (active) setAuthenticated(Boolean(data?.id));
      })
      .catch(() => {
        if (active) setAuthenticated(false);
      });

    return () => { active = false; };
  }, []);

  if (authenticated === null) return null;
  if (!authenticated) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
