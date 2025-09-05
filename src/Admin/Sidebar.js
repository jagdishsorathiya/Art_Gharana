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
              <li className={location.pathname === "/" ? "active" : ""}>
                <div className="checkbox-drop ">
                  <input type="checkbox" id="chats" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"#"}>
                    <label className="dashborde-flex">
                      <img src={Dashboard} aria-hidden="true" alt="" />
                      <h5>Dashboard</h5>
                    </label>
                  </NavLink>
                </div>
              </li>
              <li>
                <div className="checkbox-drop checkbox-user">
                  <input type="checkbox" id="users1" name="dropdowns" />
                  <label for="users1" className="dashborde-flex ">
                    {/* <i className="fa fa-commenting"></i> */}
                    <img src={Users} aria-hidden="true" alt="" />
                    <h5>Users</h5>
                  </label>
                  <ul className="drop">
                    <li className={location.pathname === "#" ? "active" : ""}>
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user"
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/"}>Manage Users</NavLink>
                      </label>
                    </li>
                    <li
                      className={
                        location.pathname === "/Admin/InstructorAvailability"
                          ? "active"
                          : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/InstructorAvailability"}>
                          Instructor Availability
                        </NavLink>
                      </label>
                    </li>
                    <li
                      className={
                        location.pathname === "/Admin/StaffDashboard"
                          ? "active"
                          : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/StaffDashboard"}>
                          Staff Dashboard
                        </NavLink>
                      </label>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <div className="checkbox-drop checkbox-user">
                  <input type="checkbox" id="courses" name="dropdowns" />
                  <label for="courses" className="dashborde-flex">
                    {/* <i className="fa fa-commenting"></i> */}
                    <img src={Courses} aria-hidden="true" alt="" />
                    <h5>Courses</h5>
                  </label>
                  <ul className="drop">
                    <li
                      className={
                        location.pathname === "/Admin/ManageCourse"
                          ? "active"
                          : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/ManageCourse"}>
                          Manage Courses
                        </NavLink>
                      </label>
                    </li>
                    <li
                      className={
                        location.pathname === "/Admin/CreateCourse"
                          ? "active"
                          : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/CreateCourse"}>
                          Create Course
                        </NavLink>
                      </label>
                    </li>
                    <li
                      className={
                        location.pathname === "/Admin/AllCourse" ? "active" : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/AllCourse"}>Categories</NavLink>
                      </label>
                    </li>
                    <li className={location.pathname === "#" ? "active" : ""}>
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"#"}>Content Repository</NavLink>
                      </label>
                    </li>
                    <li
                      className={
                        location.pathname === "/Admin/CourseOverview"
                          ? "active"
                          : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/CourseOverview"}>
                          Course Catlog
                        </NavLink>
                      </label>
                    </li>
                  </ul>
                </div>
              </li>
              <li
                className={
                  location.pathname === "/Admin/Classes" ? "active" : ""
                }
              >
                <div className="checkbox-drop">
                  <input type="checkbox" name="dropdowns" />
                  {/* <i className="fa fa-commenting"></i> */}
                  <NavLink to={"/Admin/Classes"}>
                    <label className="dashborde-flex">
                      <img src={Classroom} aria-hidden="true" alt="" />
                      <h5> Classes</h5>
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

              <li>
                <div className="checkbox-drop checkbox-user">
                  <input type="checkbox" id="setting1" name="dropdowns" />
                  <label for="setting1" className="dashborde-flex">
                    {/* <i className="fa fa-commenting"></i> */}
                    <img src={setting} aria-hidden="true" alt="" />
                    <h5>Settings </h5>
                  </label>
                  <ul className="drop">
                    <li
                      className={
                        location.pathname === "/Admin/Notification"
                          ? "active"
                          : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/Notification"}>
                          Notification
                        </NavLink>
                      </label>
                    </li>
                    <li
                      className={
                        location.pathname === "/Admin/AddGroup" ? "active" : ""
                      }
                    >
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user"
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"/Admin/AddGroup"}>Credit groups</NavLink>
                      </label>
                    </li>
                    <li className={location.pathname === "#" ? "active" : ""}>
                      <label
                        for="setting"
                        className="dashborde-flex dashborde-flex-user "
                      >
                        <span className="setting-course">
                          <i className="fa-solid fa-minus"></i>
                        </span>
                        <NavLink to={"#"}>Payment Gateway</NavLink>
                      </label>
                    </li>
                  </ul>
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
                    <Link className="dropdown-item" to="/Admin/Profile">
                      <span key="t-logout">
                        My Profile <CircleUserRound size={16} />
                      </span>
                    </Link>
                    <Link className="dropdown-item" to="/Admin/TeacherProfiles">
                      <span key="t-logout">
                        Teacher Profiles <CircleUserRound size={16} />
                      </span>
                    </Link>
                    <Link className="dropdown-item" to="/">
                      <span key="t-logout">
                        Log In <img src={Login} className="img-fluid" alt="" />
                      </span>
                    </Link>
                    <Link className="dropdown-item" to="/">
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
