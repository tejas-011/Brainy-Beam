import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";

const AdminPage = lazy(() => import("./pages/AdminPage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));

function RouteLoading() {
  return <div className="route-loading" role="status">Opening your bakery workspace…</div>;
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("threeWhiskToken") || "");
  const [staff, setStaff] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("threeWhiskStaff") || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    function handleUnauthorized() {
      localStorage.removeItem("threeWhiskToken");
      localStorage.removeItem("threeWhiskStaff");
      setToken("");
      setStaff(null);
    }
    window.addEventListener("three-whisk:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("three-whisk:unauthorized", handleUnauthorized);
  }, []);

  function signIn(payload) {
    localStorage.setItem("threeWhiskToken", payload.token);
    localStorage.setItem("threeWhiskStaff", JSON.stringify(payload.staff));
    setToken(payload.token);
    setStaff(payload.staff);
  }

  function signOut() {
    localStorage.removeItem("threeWhiskToken");
    localStorage.removeItem("threeWhiskStaff");
    setToken("");
    setStaff(null);
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/admin/login" element={token ? <Navigate to="/admin" replace /> : <Suspense fallback={<RouteLoading />}><LoginPage onLogin={signIn} /></Suspense>} />
      <Route path="/admin/*" element={token ? <Suspense fallback={<RouteLoading />}><AdminPage token={token} staff={staff} onSignOut={signOut} /></Suspense> : <Navigate to="/admin/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
