import React from "react";
import { Trash2, SquarePen } from "lucide-react";

function Payroll() {
  return (
    <div className="student-tab">
      <div className="student-table-border">
        <div className="student-table vacation-student">
          <div className="btn-select">
            <button
              className="btn-add-new"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
            >
              Add New
            </button>

            <div
              className="modal fade"
              id="exampleModal"
              tabindex="-1"
              aria-labelledby="exampleModalLabel"
              aria-hidden="true"
            >
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-close-btn">
                    <h5 id="exampleModalLabel">Add New</h5>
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
                      <label htmlFor="Active">Active Students</label>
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
                    <button type="button" className="btn btn-save-modal">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="table-chekbox table-vacation table-responsive">
          <table className="table table-borderless mb-0">
            <thead>
              <tr>
                <th>Teacher Name </th>
                <th>Modified on</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="email-thom">
                    <h4>Xyz</h4>
                  </div>
                </td>

                <td className="email-thom">
                  <h4> 25/02/2025 </h4>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-delete me-2"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal5"
                    >
                      <SquarePen />
                    </button>
                    <button className="btn-delete">
                      <Trash2 />
                    </button>

                    <div
                      className="modal fade"
                      id="exampleModal5"
                      tabindex="-1"
                      aria-labelledby="exampleModalLabel"
                      aria-hidden="true"
                    >
                      <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                          <div className="modal-close-btn cancle-class">
                            <div className="payroll-select">
                              <select name="Teacher" id="Teacher">
                                <option value="teacher">Teacher</option>
                                <option value="saab">Teacher</option>
                                <option value="mercedes">Teacher</option>
                              </select>
                            </div>
                            <div className="payroll-tab">
                              <ul
                                className="nav nav-pills mb-1"
                                id="pills-tab"
                                role="tablist"
                              >
                                <li className="nav-item" role="presentation">
                                  <button
                                    className="nav-link active"
                                    id="global-home-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#global-home"
                                    type="button"
                                    role="tab"
                                    aria-controls="global-home"
                                    aria-selected="true"
                                  >
                                    Global
                                  </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                  <button
                                    className="nav-link"
                                    id="india-profile-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#india-profile"
                                    type="button"
                                    role="tab"
                                    aria-controls="india-profile"
                                    aria-selected="false"
                                  >
                                    India
                                  </button>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div>
                            <div className="tab-content" id="pills-tabContent">
                              <div
                                className="tab-pane fade show active"
                                id="global-home"
                                role="tabpanel"
                                aria-labelledby="global-home-tab"
                                tabindex="0"
                              >
                                <div className="table-responsive table-payroll">
                                  <table className="table">
                                    <thead>
                                      <tr>
                                        <th scope="col">Class Type</th>
                                        <th scope="col">Amount</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>600</td>
                                      </tr>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>500</td>
                                      </tr>
                                      <tr>
                                        <td>Group Class 40 Min/Student</td>
                                        <td>700</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                              <div
                                className="tab-pane fade"
                                id="india-profile"
                                role="tabpanel"
                                aria-labelledby="india-profile-tab"
                                tabindex="0"
                              >
                                <div className="table-responsive table-payroll">
                                  <table className="table">
                                    <thead>
                                      <tr>
                                        <th scope="col">Class Type</th>
                                        <th scope="col">Amount</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>100</td>
                                      </tr>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>600</td>
                                      </tr>
                                      <tr>
                                        <td>Group Class 40 Min/Student</td>
                                        <td>200</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="footer-modal pt-0">
                            <button
                              type="button"
                              className="btn-can-modal"
                              data-bs-dismiss="modal"
                            >
                              Cancel
                            </button>
                            <button type="button" className="btn-save-modal ">
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="email-thom">
                    <h4>Xyz</h4>
                  </div>
                </td>

                <td className="email-thom">
                  <h4> 25/02/2025 </h4>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-delete me-2"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal5"
                    >
                      <SquarePen />
                    </button>
                    <button className="btn-delete">
                      <Trash2 />
                    </button>

                    <div
                      className="modal fade"
                      id="exampleModal5"
                      tabindex="-1"
                      aria-labelledby="exampleModalLabel"
                      aria-hidden="true"
                    >
                      <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                          <div className="modal-close-btn cancle-class">
                            <div className="payroll-select">
                              <select name="Teacher" id="Teacher">
                                <option value="teacher">Teacher</option>
                                <option value="saab">Teacher</option>
                                <option value="mercedes">Teacher</option>
                              </select>
                            </div>
                            <div className="payroll-tab">
                              <ul
                                className="nav nav-pills mb-1"
                                id="pills-tab"
                                role="tablist"
                              >
                                <li className="nav-item" role="presentation">
                                  <button
                                    className="nav-link active"
                                    id="global-home-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#global-home"
                                    type="button"
                                    role="tab"
                                    aria-controls="global-home"
                                    aria-selected="true"
                                  >
                                    Global
                                  </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                  <button
                                    className="nav-link"
                                    id="india-profile-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#india-profile"
                                    type="button"
                                    role="tab"
                                    aria-controls="india-profile"
                                    aria-selected="false"
                                  >
                                    India
                                  </button>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div>
                            <div className="tab-content" id="pills-tabContent">
                              <div
                                className="tab-pane fade show active"
                                id="global-home"
                                role="tabpanel"
                                aria-labelledby="global-home-tab"
                                tabindex="0"
                              >
                                <div className="table-responsive table-payroll">
                                  <table className="table">
                                    <thead>
                                      <tr>
                                        <th scope="col">Class Type</th>
                                        <th scope="col">Amount</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>600</td>
                                      </tr>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>500</td>
                                      </tr>
                                      <tr>
                                        <td>Group Class 40 Min/Student</td>
                                        <td>700</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                              <div
                                className="tab-pane fade"
                                id="india-profile"
                                role="tabpanel"
                                aria-labelledby="india-profile-tab"
                                tabindex="0"
                              >
                                <div className="table-responsive table-payroll">
                                  <table className="table">
                                    <thead>
                                      <tr>
                                        <th scope="col">Class Type</th>
                                        <th scope="col">Amount</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>100</td>
                                      </tr>
                                      <tr>
                                        <td>Private 60 Min/Class</td>
                                        <td>600</td>
                                      </tr>
                                      <tr>
                                        <td>Group Class 40 Min/Student</td>
                                        <td>200</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="footer-modal pt-0">
                            <button
                              type="button"
                              className="btn-can-modal"
                              data-bs-dismiss="modal"
                            >
                              Cancel
                            </button>
                            <button type="button" className="btn-save-modal ">
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Payroll;
