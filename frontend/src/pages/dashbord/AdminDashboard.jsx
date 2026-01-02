import { Outlet } from "react-router-dom";
import SideBarAdmin from "../../components/SideBarAdmin.jsx";
import "./AdminDashboard.css";
const AdminDashboard = () => {
  return (
    <div className="admindash">
      <aside>
        <SideBarAdmin />
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboard;
