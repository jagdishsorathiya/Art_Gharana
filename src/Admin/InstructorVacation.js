import React from "react";
import { Trash2 } from "lucide-react";

function InstructorVacation() {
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
              <div className="modal-dialog modal-dialog-centered ">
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
          <div className="store-btn-flex">
            <div className="dropdown">
              <button
                className="store-btn "
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="fa-solid fa-magnifying-glass"></i> Search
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
                  <div className="by-status dropdown-item mb-3">
                    <h4>By Teacher</h4>
                    <input type="text" name="" id="" />
                  </div>
                  {/* <button className="dropdown-item excel-dropdown"></button> */}
                </li>
                <li>
                  <div className="dropdown-item dropdown-clear">
                    <button className="by-clear">Clear</button>
                    <button className="by-clear by-search">Search</button>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="table-chekbox table-vacation table-responsive">
          <table className="table table-borderless mb-0">
            <thead>
              <tr>
                <th>Teacher Name </th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Impacted Classes</th>
                <th>Status</th>
                <th>Modified By</th>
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
                <td>
                  <div className="email-thom">
                    <h4>04-02-2025 </h4>
                    <h4>07:00 Am</h4>
                  </div>
                </td>
                <td>
                  <div className="email-thom">
                    <h4>04-02-2025 </h4>
                    <h4>07:00 Am</h4>
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-impacted"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal1"
                    >
                      1
                    </button>
                  </div>
                  <div
                    className="modal fade"
                    id="exampleModal1"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                      <div className="modal-content">
                        <div className="impacted-close-btn">
                          <h5 id="exampleModalLabel">Impacted Classes</h5>
                        </div>
                        <div className="modal-body text-start">
                          <div className="modal-impacted">
                            <h4>
                              Vacation: sun, 12 May 2024 05:00 PM to Fri, 17 May
                              2024 01:00PM
                            </h4>
                          </div>
                          <div className="student-flex">
                            <div className="form-group student-group ">
                              <input
                                type="checkbox"
                                id="StudentName"
                                name="StudentName"
                                value="Bike"
                              />
                              <label for="StudentName">
                                Student Name/Group Name
                              </label>
                            </div>
                            <div className="student-group">
                              <h5>Timing</h5>
                            </div>
                          </div>
                          <div className="student-flex">
                            <div className="form-group student-group ">
                              <input
                                type="checkbox"
                                id="StudentName"
                                name="StudentName"
                                value="Bike"
                              />
                              <label for="StudentName">
                                ZealShah-CA-EST-Bollywood Dance -FT-40
                              </label>
                            </div>
                            <div className="student-group">
                              <h5>
                                12 May 2024 10:30 PM to 12 May 2024 11:10 PM
                              </h5>
                            </div>
                          </div>
                        </div>
                        <div className="footer-vacation pt-0">
                          <button
                            type="button"
                            className="btn-class"
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal5"
                          >
                            Cancle Class
                          </button>
                          <button
                            type="button"
                            className="btn-class btn-reschedule"
                          >
                            Reschedule
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="email-thom">
                  <h4> Pending </h4>
                </td>
                <td>
                  <div className="email-thom">
                    <h4> Sofia Hernadez </h4>
                  </div>
                </td>
                <td>
                  <div className="text-center">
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
                            <h5>Cancle Class</h5>
                            <button
                              type="button"
                              className="btn-close"
                              data-bs-dismiss="modal"
                              aria-label="Close"
                            ></button>
                          </div>
                          <div className="modal-body ">
                            <div className="select-vacation">
                              <select name="cars" id="cars">
                                <option value="volvo">
                                  Select Schedule to cancle
                                </option>
                                <option value="saab">
                                  Select Schedule to cancle
                                </option>
                                <option value="mercedes">
                                  Select Schedule to cancle1
                                </option>
                              </select>
                            </div>
                            <div className="form-group cancle-flex">
                              <input
                                type="radio"
                                id="class"
                                name="clcancle"
                                value="Class"
                              />
                              <label for="class">Cancle Class</label>
                            </div>
                            <div className=" d-flex justify-content-center">
                              <div className="reason-main">
                                <div className="reason-vacation">
                                  <h4>Reason</h4>
                                </div>
                                <div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="technical"
                                      name="clcancle"
                                      value="technical"
                                    />
                                    <label for="technical">
                                      Instructor Technical Issue
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="learner"
                                      name="clcancle"
                                      value="learner"
                                    />
                                    <label for="learner">
                                      Learner Thechnical Issue
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="request"
                                      name="clcancle"
                                      value="request"
                                    />
                                    <label for="request">Learner Request</label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="instructor"
                                      name="clcancle"
                                      value="instructor"
                                    />
                                    <label for="instructor">
                                      Instructor Request
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="other"
                                      name="clcancle"
                                      value="other"
                                    />
                                    <label for="other">Other</label>
                                  </div>
                                  <div className="reson-input">
                                    <input type="text" name="" id="" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="footer-modal-cancle pt-0">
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
                <td>
                  <div className="email-thom">
                    <h4>04-02-2025 </h4>
                    <h4>07:00 Am</h4>
                  </div>
                </td>
                <td>
                  <div className="email-thom">
                    <h4>04-02-2025 </h4>
                    <h4>07:00 Am</h4>
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-impacted"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal1"
                    >
                      1
                    </button>
                  </div>
                  <div
                    className="modal fade"
                    id="exampleModal1"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-dialog-centered">
                      <div className="modal-content">
                        <div className="impacted-close-btn">
                          <h5 id="exampleModalLabel">Impacted Classes</h5>
                        </div>
                        <div className="modal-body text-start">
                          <div className="modal-impacted">
                            <h4>
                              Vacation: sun, 12 May 2024 05:00 PM to Fri, 17 May
                              2024 01:00PM
                            </h4>
                          </div>
                          <div className="student-flex">
                            <div className="form-group student-group ">
                              <input
                                type="checkbox"
                                id="StudentName"
                                name="StudentName"
                                value="Bike"
                              />
                              <label for="StudentName">
                                Student Name/Group Name
                              </label>
                            </div>
                            <div className="student-group">
                              <h5>Timing</h5>
                            </div>
                          </div>
                          <div className="student-flex">
                            <div className="form-group student-group ">
                              <input
                                type="checkbox"
                                id="StudentName"
                                name="StudentName"
                                value="Bike"
                              />
                              <label for="StudentName">
                                Student Name/Group Name
                              </label>
                            </div>
                            <div className="student-group">
                              <h5>Timing</h5>
                            </div>
                          </div>
                        </div>
                        <div className="footer-vacation pt-0">
                          <button
                            type="button"
                            className="btn-class"
                            data-bs-dismiss="modal"
                          >
                            Cancle Class
                          </button>
                          <button
                            type="button"
                            className="btn-class btn-reschedule"
                          >
                            Reschedule
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="email-thom">
                  <h4> Pending </h4>
                </td>
                <td>
                  <div className="email-thom">
                    <h4> Sofia Hernadez </h4>
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-delete"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal5"
                    >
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
                            <h5>Cancle Class</h5>
                            <button
                              type="button"
                              className="btn-close"
                              data-bs-dismiss="modal"
                              aria-label="Close"
                            ></button>
                          </div>
                          <div className="modal-body ">
                            <div className="select-vacation">
                              <select name="cars" id="cars">
                                <option value="volvo">
                                  Select Schedule to cancle
                                </option>
                                <option value="saab">
                                  Select Schedule to cancle
                                </option>
                                <option value="mercedes">
                                  Select Schedule to cancle1
                                </option>
                              </select>
                            </div>
                            <div className="form-group cancle-flex">
                              <input
                                type="radio"
                                id="class"
                                name="clcancle"
                                value="Class"
                              />
                              <label for="class">Cancle Class</label>
                            </div>
                            <div className=" d-flex justify-content-center">
                              <div className="reason-main">
                                <div className="reason-vacation">
                                  <h4>Reason</h4>
                                </div>
                                <div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="technical"
                                      name="clcancle"
                                      value="technical"
                                    />
                                    <label for="technical">
                                      Instructor Technical Issue
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="learner"
                                      name="clcancle"
                                      value="learner"
                                    />
                                    <label for="learner">
                                      Learner Thechnical Issue
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="request"
                                      name="clcancle"
                                      value="request"
                                    />
                                    <label for="request">Learner Request</label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="instructor"
                                      name="clcancle"
                                      value="instructor"
                                    />
                                    <label for="instructor">
                                      Instructor Request
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="other"
                                      name="clcancle"
                                      value="other"
                                    />
                                    <label for="other">Other</label>
                                  </div>
                                  <div className="reson-input">
                                    <input type="text" name="" id="" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="footer-modal-cancle pt-0">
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
                <td>
                  <div className="email-thom">
                    <h4>04-02-2025 </h4>
                    <h4>07:00 Am</h4>
                  </div>
                </td>
                <td>
                  <div className="email-thom">
                    <h4>04-02-2025 </h4>
                    <h4>07:00 Am</h4>
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-impacted"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal1"
                    >
                      1
                    </button>
                  </div>
                  <div
                    className="modal fade"
                    id="exampleModal1"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-dialog-centered">
                      <div className="modal-content">
                        <div className="impacted-close-btn">
                          <h5 id="exampleModalLabel">Impacted Classes</h5>
                        </div>
                        <div className="modal-body text-start">
                          <div className="modal-impacted">
                            <h4>
                              Vacation: sun, 12 May 2024 05:00 PM to Fri, 17 May
                              2024 01:00PM
                            </h4>
                          </div>
                          <div className="student-flex">
                            <div className="form-group student-group ">
                              <input
                                type="checkbox"
                                id="StudentName"
                                name="StudentName"
                                value="Bike"
                              />
                              <label for="StudentName">
                                Student Name/Group Name
                              </label>
                            </div>
                            <div className="student-group">
                              <h5>Timing</h5>
                            </div>
                          </div>
                          <div className="student-flex">
                            <div className="form-group student-group ">
                              <input
                                type="checkbox"
                                id="StudentName"
                                name="StudentName"
                                value="Bike"
                              />
                              <label for="StudentName">
                                Student Name/Group Name
                              </label>
                            </div>
                            <div className="student-group">
                              <h5>Timing</h5>
                            </div>
                          </div>
                        </div>
                        <div className="footer-vacation pt-0">
                          <button
                            type="button"
                            className="btn-class"
                            data-bs-dismiss="modal"
                          >
                            Cancle Class
                          </button>
                          <button
                            type="button"
                            className="btn-class btn-reschedule"
                          >
                            Reschedule
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="email-thom">
                  <h4> Pending </h4>
                </td>
                <td>
                  <div className="email-thom">
                    <h4> Sofia Hernadez </h4>
                  </div>
                </td>
                <td>
                  <div className="text-center">
                    <button
                      className="btn-delete"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal5"
                    >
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
                            <h5>Cancle Class</h5>
                            <button
                              type="button"
                              className="btn-close"
                              data-bs-dismiss="modal"
                              aria-label="Close"
                            ></button>
                          </div>
                          <div className="modal-body ">
                            <div className="select-vacation">
                              <select name="cars" id="cars">
                                <option value="volvo">
                                  Select Schedule to cancle
                                </option>
                                <option value="saab">
                                  Select Schedule to cancle
                                </option>
                                <option value="mercedes">
                                  Select Schedule to cancle1
                                </option>
                              </select>
                            </div>
                            <div className="form-group cancle-flex">
                              <input
                                type="radio"
                                id="class"
                                name="clcancle"
                                value="Class"
                              />
                              <label for="class">Cancle Class</label>
                            </div>
                            <div className=" d-flex justify-content-center">
                              <div className="reason-main">
                                <div className="reason-vacation">
                                  <h4>Reason</h4>
                                </div>
                                <div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="technical"
                                      name="clcancle"
                                      value="technical"
                                    />
                                    <label for="technical">
                                      Instructor Technical Issue
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="learner"
                                      name="clcancle"
                                      value="learner"
                                    />
                                    <label for="learner">
                                      Learner Thechnical Issue
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="request"
                                      name="clcancle"
                                      value="request"
                                    />
                                    <label for="request">Learner Request</label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="instructor"
                                      name="clcancle"
                                      value="instructor"
                                    />
                                    <label for="instructor">
                                      Instructor Request
                                    </label>
                                  </div>
                                  <div className="form-group cancle-flex">
                                    <input
                                      type="radio"
                                      id="other"
                                      name="clcancle"
                                      value="other"
                                    />
                                    <label for="other">Other</label>
                                  </div>
                                  <div className="reson-input">
                                    <input type="text" name="" id="" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="footer-modal-cancle pt-0">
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
      <div className="per-footer ">
        <div className="per-pages">
          <h3>Items per Pages 25</h3>
        </div>
        <div className="page-number">
          <h3>1</h3>
        </div>
        <div className="goto-page mt-4">
          <h3>Go to Page</h3>
          <select name="cars" id="cars">
            <option value="volvo"></option>
            <option value="saab">1</option>
            <option value="mercedes">2</option>
            <option value="audi">3</option>
          </select>
          <h3>of 1 Page</h3>
        </div>
      </div>
    </div>
  );
}

export default InstructorVacation;
