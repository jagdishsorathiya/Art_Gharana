import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import sidLogo from "../Image/sidLogo.png";
import userLogo from "../Image/user-logo.svg";
import Dashboard from "../Image/sidebar/Dashboard.svg";
import Users from "../Image/sidebar/User.svg";
import Courses from "../Image/sidebar/CourseAssign.svg";
import Classroom from "../Image/sidebar/Classroom.svg";
import CourseAssign from "../Image/sidebar/CourseAssign.svg";
import Help from "../Image/sidebar/Help.svg";
import setting from "../Image/sidebar/setting.svg";
import signing from "../Image/sidebar/Signing.svg";
import Login from "../Image/LogIn.svg";
import Logout from "../Image/LogOut.svg";
import { CircleUserRound } from "lucide-react";

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const location = useLocation();

  return (
    <div>
      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-logo">
          {/* <Link to={"/ZoneAdmin/Dashboard"}>
            <img src={logo} className="img-fluid" />
          </Link> */}
        </div>
        <div className="overflow-y">
          <div className="sidebar-link">
            <ul>
              <li
                className={
                  location.pathname === "/Student/StudentDashboard"
                    ? "active"
                    : ""
                }
              >
                <div className="checkbox-drop ">
                  <input type="checkbox" id="chats" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"/Student/StudentDashboard"}>
                    <label className="dashborde-flex">
                      <img src={Dashboard} aria-hidden="true" alt="" />
                      <h5>Dashboard</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
              <li
                className={
                  location.pathname === "/Student/StudentCourse" ? "active" : ""
                }
              >
                <div className="checkbox-drop ">
                  <input type="checkbox" id="chats" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"/Student/StudentCourse"}>
                    <label className="dashborde-flex">
                      <img src={Courses} aria-hidden="true" alt="" />
                      <h5>Course Catlog</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
              <li
                className={
                  location.pathname === "/Student/StudentClasses"
                    ? "active"
                    : ""
                }
              >
                <div className="checkbox-drop ">
                  <input type="checkbox" id="chats" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"/Student/StudentClasses"}>
                    <label className="dashborde-flex">
                      <img src={Classroom} aria-hidden="true" alt="" />
                      <h5>Classes</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
              <li
                className={
                  location.pathname === "/Student/DemoBook" ? "active" : ""
                }
              >
                <div className="checkbox-drop ">
                  <input type="checkbox" id="chats" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"/Student/DemoBook"}>
                    <label className="dashborde-flex">
                      <img src={Courses} aria-hidden="true" alt="" />
                      <h5>Demo Class book</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
              <li className={location.pathname === "#" ? "active" : ""}>
                <div className="checkbox-drop">
                  <input type="checkbox" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"#"}>
                    <label className="dashborde-flex">
                      <img src={signing} aria-hidden="true" alt="" />
                      <h5> Assesments</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
              <li className={location.pathname === "#" ? "active" : ""}>
                <div className="checkbox-drop">
                  <input type="checkbox" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"#"}>
                    <label className="dashborde-flex">
                      <img src={Help} aria-hidden="true" alt="" />
                      <h5> Help</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        className={`fixx ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}
      >
        <nav
          className={`top-header navbar navbar-expand sticky-top navbar-light ${
            isSidebarOpen ? "sidebar-open" : "sidebar-closed"
          }`}
        >
          <div className="py-2 container-fluid">
            <button
              className="sidLogo position-relative border-0 bg-transparent"
              onClick={toggleSidebar}
            >
              <img src={sidLogo} className="img-fluid" alt="" />
              <i className="fa-solid fa-bars"></i>
            </button>

            <div className="navheight justify-content-end">
              <ul className="navbar-nav navbarbottom mb-lg-0 align-items-lg-center sidbear-right">
                <li className="nav-item">
                  <button
                    type="button"
                    className="navbar-user user-logo position-relative border-0 bg-transparent"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <img src={userLogo} alt="" />
                    <h5>Sophia Hernandez</h5>
                  </button>
                  <div className="dropdown-menu dropdown-menu-end header-drop ">
                    <Link
                      className="dropdown-item"
                      to="/Student/StudentProfile"
                    >
                      <span key="t-logout">
                        Student Profile <CircleUserRound size={16} />
                      </span>
                    </Link>
                    <Link className="dropdown-item" to="#">
                      <span key="t-logout">
                        Log In <img src={Login} className="img-fluid" alt="" />
                      </span>
                    </Link>
                    <Link className="dropdown-item" to="#">
                      <span key="t-logout">
                        Log Out
                        <img src={Logout} className="img-fluid" alt="" />
                      </span>
                    </Link>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
