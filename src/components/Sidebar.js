import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaProjectDiagram, FaIndustry, FaCheckCircle, FaBoxes, FaTools, FaFileAlt, FaFileInvoiceDollar } from "react-icons/fa";
import { MdFactory } from "react-icons/md";
import './Sidebar.css';

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: <FaTachometerAlt /> },
    { name: "Projects", path: "/projects", icon: <FaProjectDiagram /> },
    { name: "Production", path: "/production", icon: <FaIndustry /> },
    { name: "Quality", path: "/quality", icon: <FaCheckCircle /> },
    { name: "Supply Chain", path: "/supply", icon: <FaBoxes /> },
    { name: "Service", path: "/service", icon: <FaTools /> },
    { name: "Documents", path: "/documents", icon: <FaFileAlt /> },
    { name: "Budget", path: "/budget", icon: <FaFileInvoiceDollar /> }
  ];

  return (
    <div className="sidebar-container">
      
      <div className="sidebar-logo">
        <div className="logo-icon">
          <MdFactory />
        </div>
        <h2>FactoryIQ</h2>
      </div>

      <ul className="sidebar-menu">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <p>FactoryIQ v2.0</p>
      </div>

    </div>
  );
}

export default Sidebar;
