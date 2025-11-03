// src/App.tsx  (or App.jsx)
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import Register from "./pages/Register";
import "./App.css";
import Login from "./pages/Login";
import AppNavbar from "./components/layout/AppNavbar";
import Home from "./pages/Home";
import SavePost from "./pages/SavePost";

function AppContent() {
  const location = useLocation();

  const hideNavbar = ["/register", "/login"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <AppNavbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/SavePost" element={<SavePost />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
