import React from "react";
import { CircleChevronLeft, CircleChevronRight, Trash2 } from "lucide-react";

function Availability() {
  return (
    <>
      <div className="overview-topic avalibility-tab">
        <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="pills-working-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-working"
              type="button"
              role="tab"
              aria-controls="pills-working"
              aria-selected="true"
            >
              Working Hours
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-instructor-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-instructor"
              type="button"
              role="tab"
              aria-controls="pills-instructor"
              aria-selected="false"
            >
              Instructor Vacation
            </button>
          </li>
        </ul>
      </div>
      <div className="tab-content" id="pills-tabContent">
        <div
          className="tab-pane fade show active"
          id="pills-working"
          role="tabpanel"
          aria-labelledby="pills-working-tab"
        >
          <div className="student-tab">
            <div className="student-tab">
              <div className="student-table">
                <div className="btn-select">
                  <button
                    className="btn-add-new"
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal2"
                  >
                    + Add <i className="fa-solid fa-caret-down"></i>
                  </button>

                  <div
                    className="modal fade"
                    id="exampleModal2"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                      <div className="modal-content">
                        <div className="modal-close-btn">
                          <h5 id="exampleModalLabel">Add Working Hours</h5>
                          <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                          ></button>
                        </div>
                        <div className="modal-body ">
                          <div className="row">
                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                              <div className="form-group check-box-instructor">
                                <input
                                  type="checkbox"
                                  id="Days"
                                  name="Days"
                                  value="Car"
                                />
                                <label for="Days">Days</label>
                              </div>
                              <div className="margin-in-bt">
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Sunday</label>
                                </div>
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Monday</label>
                                </div>
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Tuesday</label>
                                </div>
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Wesnesday</label>
                                </div>
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Thursday</label>
                                </div>
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Friday</label>
                                </div>
                                <div className="day-sun">
                                  <input
                                    type="checkbox"
                                    id="vehicle2"
                                    name="vehicle2"
                                    value="Car"
                                  />
                                  <label for="vehicle1">Saturday</label>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12">
                              <div className="start-time">
                                <label for="start">Start Time</label>
                                <br />
                                <input type="time" id="start" name="start" />
                              </div>
                              <div className="start-time">
                                <label for="start">End Time</label>
                                <br />
                                <input type="time" id="start" name="start" />
                              </div>
                              <div className="start-time">
                                <label for="Notes">Notes</label>
                                <br />
                                <textarea
                                  id="Notes"
                                  name="w3review"
                                  rows="4"
                                ></textarea>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="footer-modal pt-0">
                          <button
                            type="button"
                            className="btn bth-cancel  btn-save-availability"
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
              <div className="student-table-border">
                <div className="table-main table-chekbox table-availability table-responsive">
                  <table className="table table-borderless mb-0">
                    <thead>
                      <tr>
                        <th>Day Of Week</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Modified By</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <div className="user-instructor">
                            <h4>Monday</h4>
                          </div>
                        </td>
                        <td>
                          <div className="email-thom">
                            <h4>05:30pm</h4>
                            <h4>07:30pm</h4>
                          </div>
                        </td>
                        <td>
                          <div className="email-thom ">
                            <h4>08:30pm</h4>
                            <h4>011:30pm</h4>
                          </div>
                        </td>
                        <td className="email-thom">
                          <h4> XYZ </h4>
                        </td>
                        <td>
                          <div className="email-btn-e">
                            <button className="btn-edit">
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="user-instructor">
                            <h4>Monday</h4>
                          </div>
                        </td>
                        <td>
                          <div className="email-thom">
                            <h4>05:30pm</h4>
                            <h4>07:30pm</h4>
                          </div>
                        </td>
                        <td>
                          <div className="email-thom ">
                            <h4>08:30pm</h4>
                            <h4>011:30pm</h4>
                          </div>
                        </td>
                        <td className="email-thom">
                          <h4> XYZ </h4>
                        </td>
                        <td>
                          <div className="email-btn-e">
                            <button className="btn-edit">
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="user-instructor">
                            <h4>Monday</h4>
                          </div>
                        </td>
                        <td>
                          <div className="email-thom">
                            <h4>05:30pm</h4>
                            <h4>07:30pm</h4>
                          </div>
                        </td>
                        <td>
                          <div className="email-thom ">
                            <h4>08:30pm</h4>
                            <h4>011:30pm</h4>
                          </div>
                        </td>
                        <td className="email-thom">
                          <h4> XYZ </h4>
                        </td>
                        <td>
                          <div className="email-btn-e">
                            <button className="btn-edit">
                              <Trash2 />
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

          <div className="right-left">
            <button className="right-next">
              <CircleChevronLeft />
            </button>
            <button className="next-btn next-active">1</button>
            <button className="next-btn ">2</button>
            <button className="next-btn ">3</button>
            <button className="next-btn ">5</button>
            <button className="next-btn ">5</button>
            <button className="right-next">
              <CircleChevronRight />
            </button>
          </div>
        </div>
        <div
          className="tab-pane fade"
          id="pills-instructor"
          role="tabpanel"
          aria-labelledby="pills-instructor-tab"
        >
          <div className="student-tab">
            <div className="student-table vacation-student">
              <div className="btn-select">
                <button
                  className="btn-add-new"
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal7"
                >
                  Add New
                </button>
                <div
                  className="modal fade"
                  id="exampleModal7"
                  tabindex="-1"
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content">
                      <div className="modal-close-btn">
                        <h5 id="exampleModalLabel">Instructor Vacation</h5>
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        ></button>
                      </div>
                      <div className="modal-body ">
                        <div>
                          <div className="">
                            <div className="start-time ">
                              <label for="start">Start Time</label>
                              <br />
                              <input type="time" id="start" name="start" />
                            </div>
                            <div className="start-time ">
                              <label for="start">End Time</label>
                              <br />
                              <input type="time" id="start" name="start" />
                            </div>
                            <div className="start-time ">
                              <label for="Notes">Comment</label>
                              <br />
                              <textarea
                                id="Notes"
                                name="w3review"
                                rows="4"
                              ></textarea>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="footer-modal pt-0">
                        <button
                          type="button"
                          className="btn bth-cancel  btn-save-availability"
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
            <div className="student-table-border">
              <div className="table-main table-chekbox table-availability table-vacation table-responsive">
                <table className="table table-borderless mb-0">
                  <thead>
                    <tr>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Impacted Classes</th>
                      <th>Status</th>
                      <th>Modified By</th>
                      <th>Comment</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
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
                                    Vacation: sun, 12 May 2024 05:00 PM to Fri,
                                    17 May 2024 01:00PM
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
                                      12 May 2024 10:30 PM to 12 May 2024 11:10
                                      PM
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
                        <div className="email-thom">
                          <h4> Comment </h4>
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
                                          <label for="request">
                                            Learner Request
                                          </label>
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
                                  <button
                                    type="button"
                                    className="btn-save-modal "
                                  >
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
                                    Vacation: sun, 12 May 2024 05:00 PM to Fri,
                                    17 May 2024 01:00PM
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
                        <div className="email-thom">
                          <h4> Comment </h4>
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
                                          <label for="request">
                                            Learner Request
                                          </label>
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
                                  <button
                                    type="button"
                                    className="btn-save-modal "
                                  >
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
                          <div className="modal-dialog modal-xl modal-dialog-centered">
                            <div className="modal-content">
                              <div className="impacted-close-btn">
                                <h5 id="exampleModalLabel">Impacted Classes</h5>
                              </div>
                              <div className="modal-body text-start">
                                <div className="modal-impacted">
                                  <h4>
                                    Vacation: sun, 12 May 2024 05:00 PM to Fri,
                                    17 May 2024 01:00PM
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
                                    <h5>
                                      12 May 2024 10:30 PM to 12 May 2024 11:10
                                      PM
                                    </h5>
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
                        <div className="email-thom">
                          <h4> Comment </h4>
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
                                          <label for="request">
                                            Learner Request
                                          </label>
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
                                  <button
                                    type="button"
                                    className="btn-save-modal "
                                  >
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
            <div className="right-left">
              <button className="right-next">
                <CircleChevronLeft />
              </button>
              <button className="next-btn next-active">1</button>
              <button className="next-btn ">2</button>
              <button className="next-btn ">3</button>
              <button className="next-btn ">5</button>
              <button className="next-btn ">5</button>
              <button className="right-next">
                <CircleChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Availability;
