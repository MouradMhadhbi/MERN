import { Link } from "react-router-dom";
import "./side.css";
const SideBarAdmin = () => {
  return (
    <div className="side">
      <ul>
        <li>
          <Link to="register">Add user</Link>
        </li>
        <li>
          <Link to="manageusers">Manage user</Link>
        </li>
        <li>
          <Link to="/admin/dashboard">Setting</Link>
        </li>
      </ul>
    </div>
  );
};

export default SideBarAdmin;
