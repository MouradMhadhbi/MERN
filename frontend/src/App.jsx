import { Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import AdminDashboard from "./pages/dashbord/AdminDashboard.jsx";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import { useDispatch, useSelector } from "react-redux";
import { use, useEffect } from "react";
import { current } from "./JS/features/authSlice.js";
import RouteAdmin from "./routes/RouteAdmin.jsx";
import Spiner from "./components/Spiner.jsx";
import { ToastContainer } from "react-toastify";
import ManageUsers from "./pages/dashbord/ManageUsers.jsx";
function App() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { initializing } = useSelector((state) => state.auth);
  useEffect(() => {
    dispatch(current());
  }, [dispatch]);

  return (
    <div>
      {initializing && <Spiner />}
      {user && <NavBar />}
      <Routes>
        {/* Login */}

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        {/* Register */}
        <Route
          path="/admin/dashboard"
          element={
            <RouteAdmin>
              <AdminDashboard />
            </RouteAdmin>
          }
        >
          <Route path="register" element={<Register />} />
          <Route path='manageusers' element={<ManageUsers/>}/>
        </Route>
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
      {user && <Footer />}
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
    </div>
  );
}

export default App;
