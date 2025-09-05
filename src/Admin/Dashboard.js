import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Store, ArrowDownWideNarrow } from "lucide-react";
import userStudent from "../Image/userStudent.svg";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState("Student");

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleUserTypeChange = (event) => {
    setSelectedUserType(event.target.value);
  };

  return (
    <div>
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`asside ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 py-20">
              <div className="student-type-flex">
                <div className="student-type">
                  <input
                    type="radio"
                    id="student"
                    name="fav_language"
                    value="Student"
                    checked={selectedUserType === "Student"}
                    onChange={handleUserTypeChange}
                  />
                  <label htmlFor="student">Student</label>
                </div>
                <div className="student-type">
                  <input
                    type="radio"
                    id="teacher"
                    name="fav_language"
                    value="Teacher"
                    checked={selectedUserType === "Teacher"}
                    onChange={handleUserTypeChange}
                  />
                  <label htmlFor="teacher">Teacher</label>
                </div>
                <div className="student-type">
                  <input
                    type="radio"
                    id="parent"
                    name="fav_language"
                    value="Parent"
                    checked={selectedUserType === "Parent"}
                    onChange={handleUserTypeChange}
                  />
                  <label htmlFor="parent">Parent</label>
                </div>
                <div className="student-type">
                  <input
                    type="radio"
                    id="staff"
                    name="fav_language"
                    value="Staff"
                    checked={selectedUserType === "Staff"}
                    onChange={handleUserTypeChange}
                  />
                  <label htmlFor="staff">Staff</label>
                </div>
              </div>
            </div>

            <div className="col-12">
              {selectedUserType === "Student" && (
                <div className="student-tab" id="Student">
                  {/* Student tab content as existing */}
                  <ul
                    className="nav nav-pills mb-1"
                    id="pills-tab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link active"
                        id="students-home-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#students-home"
                        type="button"
                        role="tab"
                        aria-controls="students-home"
                        aria-selected="true"
                      >
                        Students
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link"
                        id="groups-profile-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#groups-profile"
                        type="button"
                        role="tab"
                        aria-controls="groups-profile"
                        aria-selected="false"
                      >
                        Groups
                      </button>
                    </li>
                  </ul>
                  <div className="tab-content" id="pills-tabContent">
                    <div
                      className="tab-pane fade show active"
                      id="students-home"
                      role="tabpanel"
                      aria-labelledby="students-home-tab"
                      tabindex="0"
                    >
                      <div className="student-table-border">
                        <div className="student-table">
                          <div className="btn-select">
                            <Link
                              to={"/Admin/AddNewStudent"}
                              className="btn-add-new"
                            >
                              + Add New{" "}
                              <i className="fa-solid fa-caret-down"></i>
                            </Link>
                            <div className="dropdown">
                              <a
                                className="btn-option "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-gear"></i> Options
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-users"></i> Create
                                    Group
                                  </button>
                                </li>
                                <li>
                                  <div className="dropdown-item excel-dropdown">
                                    Set Status To
                                  </div>
                                  <div className="dropdown-item dropdown-flex ">
                                    <button className="status">Active</button>
                                    <div className="status inactive">
                                      Inactive
                                    </div>
                                    <div className="status formar">Formar</div>
                                    <div className="status trial">Trial</div>
                                  </div>
                                  <div className="excel-dropdown disable-drowp">
                                    <h6> Disable</h6>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="store-btn-flex">
                            {/* <button></button> */}

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <Store size={20} /> Columns
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <ArrowDownWideNarrow size={20} /> Sort
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <button
                                className="store-btn "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Search
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <ul className="dropdown-menu input-resize">
                                <li>
                                  <div className="dropdown-item dropdown-input">
                                    <div className="search-icon">
                                      <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <input
                                      type="text"
                                      name=""
                                      placeholder="Search....."
                                      id=""
                                    />
                                  </div>
                                </li>

                                <li>
                                  <div className="by-status dropdown-item">
                                    <h4>By Status</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>

                                <li>
                                  <div className="by-status dropdown-item mb-3">
                                    <h4>By Teacher</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>
                                <li>
                                  <div className="dropdown-item dropdown-clear">
                                    <button className="by-clear">Clear</button>
                                    <button className="by-clear by-search">
                                      Search
                                    </button>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="table-chekbox table-responsive">
                          <table className="table table-borderless mb-0">
                            <thead>
                              <tr>
                                <th className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle1"
                                    name="vehicle1"
                                    value="Bike"
                                  />
                                </th>
                                <th>Name </th>
                                <th>Email</th>
                                <th>Families</th>
                                <th>Teacher</th>
                                <th>Country Time Zone</th>
                                <th>group Student</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name">
                                    <h4>Richard Thompson</h4>
                                    <h4>John Doe</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name">
                                    <h4>Richard Thompson</h4>
                                    <h4>John Doe</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name student-name-t">
                                    <h4>-</h4>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="groups-profile"
                      role="tabpanel"
                      aria-labelledby="groups-profile-tab"
                      tabindex="0"
                    >
                      <div className="student-table-border">
                        <div className="student-table">
                          <div className="btn-select">
                            <button
                              className="btn-add-new"
                              type="button"
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal1"
                            >
                              + Create Group
                            </button>

                            <div
                              className="modal fade"
                              id="exampleModal1"
                              tabindex="-1"
                              aria-labelledby="exampleModalLabel"
                              aria-hidden="true"
                            >
                              <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                  <div className="modal-close-btn">
                                    <h5 id="exampleModalLabel">Create Group</h5>
                                    <button
                                      type="button"
                                      className="btn-close"
                                      data-bs-dismiss="modal"
                                      aria-label="Close"
                                    ></button>
                                  </div>
                                  <div className="modal-body ">
                                    <div className="form-group group-name">
                                      <label htmlFor="Group">Group Name</label>
                                      <input type="text" name="Group" id="" />
                                    </div>
                                    <div className="form-group group-name">
                                      <label htmlFor="Active">
                                        Active Students
                                      </label>
                                      <input type="text" name="Active" id="" />
                                    </div>
                                  </div>
                                  <div className="footer-modal pt-0">
                                    <button
                                      type="button"
                                      className="btn btn-cancel-modal"
                                      data-bs-dismiss="modal"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-save-modal"
                                    >
                                      Save
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="dropdown">
                              <a
                                className="btn-option "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-gear"></i> Options
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-users"></i> Create
                                    Group
                                  </button>
                                </li>
                                <li>
                                  <div className="dropdown-item excel-dropdown">
                                    Set Status To
                                  </div>
                                  <div className="dropdown-item dropdown-flex ">
                                    <button className="status">Active</button>
                                    <div className="status inactive">
                                      Inactive
                                    </div>
                                    <div className="status formar">Formar</div>
                                    <div className="status trial">Trial</div>
                                  </div>
                                  <div className="excel-dropdown disable-drowp">
                                    <h6> Disable</h6>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="store-btn-flex">
                            {/* <button></button> */}

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <Store size={20} /> Columns
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <ArrowDownWideNarrow size={20} /> Sort
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <button
                                className="store-btn "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Search
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <ul className="dropdown-menu input-resize">
                                <li>
                                  <div className="dropdown-item dropdown-input">
                                    <div className="search-icon">
                                      <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <input
                                      type="text"
                                      name=""
                                      placeholder="Search....."
                                      id=""
                                    />
                                  </div>
                                </li>

                                <li>
                                  <div className="by-status dropdown-item">
                                    <h4>By Status</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>

                                <li>
                                  <div className="by-status dropdown-item mb-3">
                                    <h4>By Teacher</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>
                                <li>
                                  <div className="dropdown-item dropdown-clear">
                                    <button className="by-clear">Clear</button>
                                    <button className="by-clear by-search">
                                      Search
                                    </button>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="table-chekbox table-responsive">
                          <table className="table table-borderless mb-0">
                            <thead>
                              <tr>
                                <th className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle1"
                                    name="vehicle1"
                                    value="Bike"
                                  />
                                </th>
                                <th>Group Name </th>
                                <th>Email</th>
                                <th>Families</th>
                                <th>Teacher</th>
                                <th>Country Time Zone</th>
                                <th>group Student</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name">
                                    <h4>Richard Thompson</h4>
                                    <h4>John Doe</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <h4>Richard Thompson</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name">
                                    <h4>Richard Thompson</h4>
                                    <h4>John Doe</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name student-name-t">
                                    <h4>-</h4>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedUserType === "Teacher" && (
                <div className="student-tab" id="Student">
                  {/* Student tab content as existing */}
                  <ul
                    className="nav nav-pills mb-1"
                    id="pills-tab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link active"
                        id="teacher-home-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#teacher-home"
                        type="button"
                        role="tab"
                        aria-controls="teacher-home"
                        aria-selected="true"
                      >
                        Teacher
                      </button>
                    </li>
                  </ul>
                  <div className="tab-content" id="pills-tabContent">
                    <div
                      className="tab-pane fade show active"
                      id="teacher-home"
                      role="tabpanel"
                      aria-labelledby="teacher-home-tab"
                      tabindex="0"
                    >
                      <div className="student-table-border">
                        <div className="student-table">
                          <div className="btn-select">
                            <Link
                              to="/Admin/AddNewTeacher"
                              className="btn-add-new"
                            >
                              + Add New{" "}
                              <i className="fa-solid fa-caret-down"></i>
                            </Link>
                            <div className="dropdown">
                              <a
                                className="btn-option "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-gear"></i> Options
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-users"></i> Create
                                    Group
                                  </button>
                                </li>
                                <li>
                                  <div className="dropdown-item excel-dropdown">
                                    Set Status To
                                  </div>
                                  <div className="dropdown-item dropdown-flex ">
                                    <button className="status">Active</button>
                                    <div className="status inactive">
                                      Inactive
                                    </div>
                                    <div className="status formar">Formar</div>
                                    <div className="status trial">Trial</div>
                                  </div>
                                  <div className="excel-dropdown disable-drowp">
                                    <h6> Disable</h6>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="store-btn-flex">
                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <Store size={20} /> Columns
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <ArrowDownWideNarrow size={20} /> Sort
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <button
                                className="store-btn "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Search
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <ul className="dropdown-menu input-resize">
                                <li>
                                  <div className="dropdown-item dropdown-input">
                                    <div className="search-icon">
                                      <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <input
                                      type="text"
                                      name=""
                                      placeholder="Search....."
                                      id=""
                                    />
                                  </div>
                                </li>

                                <li>
                                  <div className="by-status dropdown-item">
                                    <h4>By Status</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>

                                <li>
                                  <div className="by-status dropdown-item mb-3">
                                    <h4>By Teacher</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>
                                <li>
                                  <div className="dropdown-item dropdown-clear">
                                    <button className="by-clear">Clear</button>
                                    <button className="by-clear by-search">
                                      Search
                                    </button>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="table-chekbox table-responsive">
                          <table className="table table-borderless mb-0">
                            <thead>
                              <tr>
                                <th className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle1"
                                    name="vehicle1"
                                    value="Bike"
                                  />
                                </th>
                                <th>Name </th>
                                <th>Contact</th>
                                <th>Art Form</th>
                                <th>Active Students</th>
                                <th>Country Time Zone</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>Piano</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom text-center">
                                    <h4> 1 </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>Piano</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom text-center">
                                    <h4> 1 </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>Piano</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom text-center">
                                    <h4> 1 </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedUserType === "Parent" && (
                <div className="student-tab" id="Student">
                  {/* Student tab content as existing */}
                  <ul
                    className="nav nav-pills mb-1"
                    id="pills-tab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link active"
                        id="parent-home-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#parent-home"
                        type="button"
                        role="tab"
                        aria-controls="parent-home"
                        aria-selected="true"
                      >
                        Parent
                      </button>
                    </li>
                  </ul>
                  <div className="tab-content" id="pills-tabContent">
                    <div
                      className="tab-pane fade show active"
                      id="parent-home"
                      role="tabpanel"
                      aria-labelledby="parent-home-tab"
                      tabindex="0"
                    >
                      <div className="student-table-border">
                        <div className="student-table">
                          <div className="btn-select">
                            <div className="dropdown">
                              <a
                                className="btn-option "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-gear"></i> Options
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-users"></i> Create
                                    Group
                                  </button>
                                </li>
                                <li>
                                  <div className="dropdown-item excel-dropdown">
                                    Set Status To
                                  </div>
                                  <div className="dropdown-item dropdown-flex ">
                                    <button className="status">Active</button>
                                    <div className="status inactive">
                                      Inactive
                                    </div>
                                    <div className="status formar">Formar</div>
                                    <div className="status trial">Trial</div>
                                  </div>
                                  <div className="excel-dropdown disable-drowp">
                                    <h6> Disable</h6>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="store-btn-flex">
                            {/* <button></button> */}

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <Store size={20} /> Columns
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <ArrowDownWideNarrow size={20} /> Sort
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <button
                                className="store-btn "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Search
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <ul className="dropdown-menu input-resize">
                                <li>
                                  <div className="dropdown-item dropdown-input">
                                    <div className="search-icon">
                                      <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <input
                                      type="text"
                                      name=""
                                      placeholder="Search....."
                                      id=""
                                    />
                                  </div>
                                </li>

                                <li>
                                  <div className="by-status dropdown-item">
                                    <h4>By Status</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>

                                <li>
                                  <div className="by-status dropdown-item mb-3">
                                    <h4>By Teacher</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>
                                <li>
                                  <div className="dropdown-item dropdown-clear">
                                    <button className="by-clear">Clear</button>
                                    <button className="by-clear by-search">
                                      Search
                                    </button>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="table-chekbox table-responsive">
                          <table className="table table-borderless mb-0">
                            <thead>
                              <tr>
                                <th className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle1"
                                    name="vehicle1"
                                    value="Bike"
                                  />
                                </th>
                                <th>Name </th>
                                <th>Contact</th>
                                <th>Student</th>
                                <th>Family Credits</th>
                                <th>Country Time Zone</th>
                                <th>Teacher</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <Link
                                    to={"/Admin/ParentProfile"}
                                    className="grounName"
                                  >
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </Link>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom xyz-color">
                                    <h4>XYZ</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom text-center">
                                    <h4> 8 </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4> HUJH</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <Link
                                    to={"/Admin/ParentProfile"}
                                    className="grounName"
                                  >
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </Link>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom xyz-color">
                                    <h4>XYZ</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom text-center">
                                    <h4> 8 </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4> HUJH</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <Link
                                    to={"/Admin/ParentProfile"}
                                    className="grounName"
                                  >
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </Link>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom xyz-color">
                                    <h4>XYZ</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom text-center">
                                    <h4> 8 </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4> HUJH</h4>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedUserType === "Staff" && (
                <div className="student-tab" id="Student">
                  {/* Student tab content as existing */}
                  <ul
                    className="nav nav-pills mb-1"
                    id="pills-tab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link active"
                        id="staff-home-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#staff-home"
                        type="button"
                        role="tab"
                        aria-controls="staff-home"
                        aria-selected="true"
                      >
                        Staff
                      </button>
                    </li>
                  </ul>
                  <div className="tab-content" id="pills-tabContent">
                    <div
                      className="tab-pane fade show active"
                      id="staff-home"
                      role="tabpanel"
                      aria-labelledby="staff-home-tab"
                      tabindex="0"
                    >
                      <div className="student-table-border">
                        <div className="student-table">
                          <div className="btn-select">
                            <Link
                              to={"/Admin/NewStaff"}
                              className="btn-add-new"
                            >
                              + Add New Staff
                            </Link>

                            <div
                              className="modal fade"
                              id="exampleModal5"
                              tabindex="-1"
                              aria-labelledby="exampleModalLabel"
                              aria-hidden="true"
                            >
                              <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                  <div className="modal-close-btn">
                                    <h5 id="exampleModalLabel">
                                      Add New Staff
                                    </h5>
                                    <button
                                      type="button"
                                      className="btn-close"
                                      data-bs-dismiss="modal"
                                      aria-label="Close"
                                    ></button>
                                  </div>
                                  <div className="modal-body ">
                                    <div className="form-group group-name">
                                      <label htmlFor="Group">Group Name</label>
                                      <input type="text" name="Group" id="" />
                                    </div>
                                    <div className="form-group group-name">
                                      <label htmlFor="Active">
                                        Active Staff
                                      </label>
                                      <input type="text" name="Active" id="" />
                                    </div>
                                  </div>
                                  <div className="footer-modal pt-0">
                                    <button
                                      type="button"
                                      className="btn btn-cancel-modal"
                                      data-bs-dismiss="modal"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-save-modal"
                                    >
                                      Save
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="dropdown">
                              <a
                                className="btn-option "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-gear"></i> Options
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-users"></i> Create
                                    Group
                                  </button>
                                </li>
                                <li>
                                  <div className="dropdown-item excel-dropdown">
                                    Set Status To
                                  </div>
                                  <div className="dropdown-item dropdown-flex ">
                                    <button className="status">Active</button>
                                    <div className="status inactive">
                                      Inactive
                                    </div>
                                    <div className="status formar">Formar</div>
                                    <div className="status trial">Trial</div>
                                  </div>
                                  <div className="excel-dropdown disable-drowp">
                                    <h6> Disable</h6>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="store-btn-flex">
                            {/* <button></button> */}

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <Store size={20} /> Columns
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <ArrowDownWideNarrow size={20} /> Sort
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <button
                                className="store-btn "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Search
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <ul className="dropdown-menu input-resize">
                                <li>
                                  <div className="dropdown-item dropdown-input">
                                    <div className="search-icon">
                                      <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <input
                                      type="text"
                                      name=""
                                      placeholder="Search....."
                                      id=""
                                    />
                                  </div>
                                </li>

                                <li>
                                  <div className="by-status dropdown-item">
                                    <h4>By Status</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>

                                <li>
                                  <div className="by-status dropdown-item mb-3">
                                    <h4>By Teacher</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>
                                <li>
                                  <div className="dropdown-item dropdown-clear">
                                    <button className="by-clear">Clear</button>
                                    <button className="by-clear by-search">
                                      Search
                                    </button>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="table-chekbox table-responsive">
                          <table className="table table-borderless mb-0">
                            <thead>
                              <tr>
                                <th className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle1"
                                    name="vehicle1"
                                    value="Bike"
                                  />
                                </th>
                                <th>Name </th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Working Hours</th>
                                <th>Country Time Zone</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <Link
                                    to={"/Admin/StaffProfile"}
                                    className="grounName"
                                  >
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </Link>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>Sales</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom ">
                                    <h4> 05:00 AMTo 11:00 AM </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <Link
                                    to={"/Admin/StaffProfile"}
                                    className="grounName"
                                  >
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </Link>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>Support</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom ">
                                    <h4> 05:00 AMTo 11:00 AM </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <Link
                                    to={"/Admin/StaffProfile"}
                                    className="grounName"
                                  >
                                    <div className="user-student">
                                      <img
                                        src={userStudent}
                                        className="img-fluid"
                                        alt=""
                                      />
                                    </div>
                                    <h4>Sophia Hernandez</h4>
                                  </Link>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>Support</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom ">
                                    <h4> 05:00 AMTo 11:00 AM </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="groups-profile"
                      role="tabpanel"
                      aria-labelledby="groups-profile-tab"
                      tabindex="0"
                    >
                      <div className="student-table-border">
                        <div className="student-table">
                          <div className="btn-select">
                            <button
                              className="btn-add-new"
                              type="button"
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal1"
                            >
                              + Create Group
                            </button>

                            <div
                              className="modal fade"
                              id="exampleModal1"
                              tabindex="-1"
                              aria-labelledby="exampleModalLabel"
                              aria-hidden="true"
                            >
                              <div className="modal-dialog modal-dialog-centered">
                                <div className="modal-content">
                                  <div className="modal-close-btn">
                                    <h5 id="exampleModalLabel">Create Group</h5>
                                    <button
                                      type="button"
                                      className="btn-close"
                                      data-bs-dismiss="modal"
                                      aria-label="Close"
                                    ></button>
                                  </div>
                                  <div className="modal-body ">
                                    <div className="form-group group-name">
                                      <label htmlFor="Group">Group Name</label>
                                      <input type="text" name="Group" id="" />
                                    </div>
                                    <div className="form-group group-name">
                                      <label htmlFor="Active">
                                        Active Students
                                      </label>
                                      <input type="text" name="Active" id="" />
                                    </div>
                                  </div>
                                  <div className="footer-modal pt-0">
                                    <button
                                      type="button"
                                      className="btn btn-cancel-modal"
                                      data-bs-dismiss="modal"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-save-modal"
                                    >
                                      Save
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="dropdown">
                              <a
                                className="btn-option "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-gear"></i> Options
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-users"></i> Create
                                    Group
                                  </button>
                                </li>
                                <li>
                                  <div className="dropdown-item excel-dropdown">
                                    Set Status To
                                  </div>
                                  <div className="dropdown-item dropdown-flex ">
                                    <button className="status">Active</button>
                                    <div className="status inactive">
                                      Inactive
                                    </div>
                                    <div className="status formar">Formar</div>
                                    <div className="status trial">Trial</div>
                                  </div>
                                  <div className="excel-dropdown disable-drowp">
                                    <h6> Disable</h6>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="store-btn-flex">
                            {/* <button></button> */}

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <Store size={20} /> Columns
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <a
                                className="store-btn"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <ArrowDownWideNarrow size={20} /> Sort
                                <i className="fa-solid fa-caret-down"></i>
                              </a>

                              <ul className="dropdown-menu">
                                <li>
                                  <button className="dropdown-item excel-dropdown">
                                    <i className="fa-solid fa-download"></i>
                                    Download as Excel
                                  </button>
                                </li>
                              </ul>
                            </div>

                            <div className="dropdown">
                              <button
                                className="store-btn "
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Search
                                <i className="fa-solid fa-caret-down"></i>
                              </button>

                              <ul className="dropdown-menu">
                                <li>
                                  <div className="dropdown-item dropdown-input">
                                    <div className="search-icon">
                                      <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <input
                                      type="text"
                                      name=""
                                      placeholder="Search....."
                                      id=""
                                    />
                                  </div>
                                </li>

                                <li>
                                  <div className="by-status dropdown-item">
                                    <h4>By Status</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>

                                <li>
                                  <div className="by-status dropdown-item mb-3">
                                    <h4>By Teacher</h4>
                                    <input type="text" name="" id="" />
                                  </div>
                                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                                </li>
                                <li>
                                  <div className="dropdown-item dropdown-clear">
                                    <button className="by-clear">Clear</button>
                                    <button className="by-clear by-search">
                                      Search
                                    </button>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="table-chekbox table-responsive">
                          <table className="table table-borderless mb-0">
                            <thead>
                              <tr>
                                <th className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle1"
                                    name="vehicle1"
                                    value="Bike"
                                  />
                                </th>
                                <th>Group Name </th>
                                <th>Email</th>
                                <th>Families</th>
                                <th>Teacher</th>
                                <th>Country Time Zone</th>
                                <th>group Student</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name">
                                    <h4>Richard Thompson</h4>
                                    <h4>John Doe</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <h4>Richard Thompson</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name">
                                    <h4>Richard Thompson</h4>
                                    <h4>John Doe</h4>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td className="chekbox-td">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="exampl"
                                  />
                                </td>
                                <td>
                                  <div className="grounName">
                                    <h4>Sophia Hernandez</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4>+1 (555) 321-0987</h4>
                                    <h4>thompson@example.com</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom">
                                    <h4 className="mb-2">Sophia Hernandez</h4>
                                    <h4>Natalie Clark</h4>
                                  </div>
                                </td>
                                <td>
                                  <div className="email-thom student-name-t">
                                    <h4> - </h4>
                                  </div>
                                </td>
                                <td className="email-thom">
                                  <h4> us / estern </h4>
                                </td>
                                <td>
                                  <div className="student-name student-name-t">
                                    <h4>-</h4>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
