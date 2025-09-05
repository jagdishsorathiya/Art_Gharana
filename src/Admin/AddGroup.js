import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { ToggleLeft, SquarePen, Plus } from "lucide-react";

function AddGroup() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div>
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`asside ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="container-fluid add-group">
          <div className="btn-add">
            <button>
              <Plus />
              Add Group
            </button>
          </div>
          <div className="notification py-20 pt-0">
            <div className="overview-topic">
              <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="pills-home-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-home"
                    type="button"
                    role="tab"
                    aria-controls="pills-home"
                    aria-selected="true"
                  >
                    India
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="pills-profile-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-profile"
                    type="button"
                    role="tab"
                    aria-controls="pills-profile"
                    aria-selected="false"
                  >
                    Global
                  </button>
                </li>
              </ul>
            </div>
            <div className="tab-content" id="pills-tabContent">
              <div
                className="tab-pane fade show active"
                id="pills-home"
                role="tabpanel"
                aria-labelledby="pills-home-tab"
              >
                <div className="table-responsive">
                  <table
                    className="email-table"
                    cellSpacing="0"
                    cellPadding="10"
                  >
                    <thead>
                      <tr>
                        <th>Class Type</th>
                        <th>Duration</th>
                        <th>Payment Gateway</th>
                        <th>Original Price</th>
                        <th>No. of Credits</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>40 Min Private Class</td>
                        <td>40 Min</td>
                        <td>PayPal</td>
                        <td>3000</td>
                        <td>8</td>
                        <td>
                          <div className="swich-button">
                            <div className="switch">
                              <input type="checkbox" id="toggleAll12" />
                              <label for="toggleAll12"></label>
                            </div>
                            <button
                              type="button"
                              className="button-toggle"
                              data-bs-toggle="modal"
                              data-bs-target="#edit"
                            >
                              <SquarePen />
                            </button>
                          </div>
                          <div
                            className="modal fade"
                            id="edit"
                            tabIndex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">Edit</h5>
                                </div>
                                <div className="modal-body">
                                  <div className="add-model row ">
                                    <div className="col-4">
                                      <div className="nameinput">
                                        <label htmlFor="name">Name</label>
                                      </div>
                                    </div>
                                    <div className="col-6">
                                      <div className="nameinput">
                                        <input type="text" id="name" />
                                      </div>
                                    </div>
                                    <div className="col-4">
                                      <div className="nameinput">
                                        <label htmlFor="per">Per</label>
                                      </div>
                                    </div>
                                    <div className="col-6">
                                      <div className="selection">
                                        <select>
                                          <option value="class">Class</option>
                                          <option value="student">
                                            Student
                                          </option>
                                        </select>
                                      </div>
                                    </div>
                                    <div className="col-4">
                                      <div className="nameinput">
                                        <label htmlFor="name">Link</label>
                                      </div>
                                    </div>
                                    <div className="col-6">
                                      <div className="nameinput">
                                        <input type="text" id="name" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>60 Min Private Class</td>
                        <td>60 Min</td>
                        <td>PayPal</td>
                        <td>5000</td>
                        <td>8</td>
                        <td>
                          <div className="swich-button">
                            <div className="switch">
                              <input type="checkbox" id="toggleAll13" />
                              <label for="toggleAll13"></label>
                            </div>
                            <button
                              type="button"
                              className="button-toggle"
                              data-bs-toggle="modal"
                              data-bs-target="#squarePen"
                            >
                              <SquarePen />
                            </button>
                          </div>
                          <div
                            className="modal fade"
                            id="squarePen"
                            tabIndex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content sure">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel"></h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="modal-body yesno">
                                  <h6>Are You Sure You Want to Delete</h6>
                                  <button
                                    type="button"
                                    className="btn-no"
                                    data-bs-dismiss="modal"
                                  >
                                    No
                                  </button>
                                  <button type="button" className="btn-yes">
                                    Yes
                                  </button>
                                </div>
                                <div className="footer-modal"></div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={6}>
                          <div className="mt-0 btn-add  text-start">
                            <button>
                              <Plus />
                              Add Class Type
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="pills-profile"
                role="tabpanel"
                aria-labelledby="pills-profile-tab"
              >
                <div className="table-responsive">
                  <table
                    className="email-table"
                    cellSpacing="0"
                    cellPadding="10"
                  >
                    <thead>
                      <tr>
                        <th>Class Type</th>
                        <th>Duration</th>
                        <th>Payment Gateway</th>
                        <th>Original Price</th>
                        <th>No. of Credits</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>40 Min Private Class</td>
                        <td>40 Min</td>
                        <td>PayPal</td>
                        <td>3000</td>
                        <td>8</td>
                        <td>
                          <div className="swich-button">
                            <div className="switch">
                              <input type="checkbox" id="toggleAll12" />
                              <label for="toggleAll12"></label>
                            </div>
                            <button
                              type="button"
                              className="button-toggle"
                              data-bs-toggle="modal"
                              data-bs-target="#edit"
                            >
                              <SquarePen />
                            </button>
                          </div>
                          <div
                            className="modal fade"
                            id="edit"
                            tabIndex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel">Edit</h5>
                                </div>
                                <div className="modal-body">
                                  <div className="add-model row ">
                                    <div className="col-4">
                                      <div className="nameinput">
                                        <label htmlFor="name">Name</label>
                                      </div>
                                    </div>
                                    <div className="col-6">
                                      <div className="nameinput">
                                        <input type="text" id="name" />
                                      </div>
                                    </div>
                                    <div className="col-4">
                                      <div className="nameinput">
                                        <label htmlFor="per">Per</label>
                                      </div>
                                    </div>
                                    <div className="col-6">
                                      <div className="selection">
                                        <select>
                                          <option value="class">Class</option>
                                          <option value="student">
                                            Student
                                          </option>
                                        </select>
                                      </div>
                                    </div>
                                    <div className="col-4">
                                      <div className="nameinput">
                                        <label htmlFor="name">Link</label>
                                      </div>
                                    </div>
                                    <div className="col-6">
                                      <div className="nameinput">
                                        <input type="text" id="name" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>60 Min Private Class</td>
                        <td>60 Min</td>
                        <td>PayPal</td>
                        <td>5000</td>
                        <td>8</td>
                        <td>
                          <div className="swich-button">
                            <div className="switch">
                              <input type="checkbox" id="toggleAll13" />
                              <label for="toggleAll13"></label>
                            </div>
                            <button
                              type="button"
                              className="button-toggle"
                              data-bs-toggle="modal"
                              data-bs-target="#squarePen"
                            >
                              <SquarePen />
                            </button>
                          </div>
                          <div
                            className="modal fade"
                            id="squarePen"
                            tabIndex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                          >
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                              <div className="modal-content sure">
                                <div className="modal-close-btn">
                                  <h5 id="exampleModalLabel"></h5>
                                  <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                  ></button>
                                </div>
                                <div className="modal-body yesno">
                                  <h6>Are You Sure You Want to Delete</h6>
                                  <button
                                    type="button"
                                    className="btn-no"
                                    data-bs-dismiss="modal"
                                  >
                                    No
                                  </button>
                                  <button type="button" className="btn-yes">
                                    Yes
                                  </button>
                                </div>
                                <div className="footer-modal"></div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={6}>
                          <div className="mt-0 btn-add  text-start">
                            <button>
                              <Plus />
                              Add Class Type
                            </button>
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
      </div>
    </div>
  );
}

export default AddGroup;
