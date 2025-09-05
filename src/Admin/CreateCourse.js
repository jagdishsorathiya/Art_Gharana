import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import TextEditor from "./TextEditor";
import Attachment from "./Attachment";
import { SquarePen, ChevronDown, Trash2, Trash } from "lucide-react";
import DragAndDrop from "./DragAndDrop";

function CreateCourse() {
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
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 py-20">
              <div className="back-to-user">
                <Link to={"/"}>
                  <i className="fa-solid fa-angles-left"></i> Create Course
                </Link>
              </div>
            </div>

            <div className="col-12">
              <>
                <div className="category-flex">
                  <div className="category-select">
                    <select name="Category" id="Category">
                      <option value="volvo">Category</option>
                      <option value="saab">Category</option>
                      <option value="mercedes">Category</option>
                    </select>
                  </div>
                  <div>
                    <button className="create-category-btn">+ Create</button>
                  </div>
                </div>
                <div>
                  <div className=" course-tab" id="Student">
                    {/* Student tab content as existing */}
                    <ul
                      className="nav nav-pills mb-1"
                      id="pills-tab"
                      role="tablist"
                    >
                      <li className="nav-item" role="presentation">
                        <button
                          className="nav-link active"
                          id="view-home-tab"
                          data-bs-toggle="pill"
                          data-bs-target="#view-home"
                          type="button"
                          role="tab"
                          aria-controls="view-home"
                          aria-selected="true"
                        >
                          Over View
                        </button>
                      </li>
                      <li className="nav-item" role="presentation">
                        <button
                          className="nav-link"
                          id="covered-profile-tab"
                          data-bs-toggle="pill"
                          data-bs-target="#covered-profile"
                          type="button"
                          role="tab"
                          aria-controls="covered-profile"
                          aria-selected="false"
                        >
                          Topic covered
                        </button>
                      </li>
                      <li className="nav-item" role="presentation">
                        <button
                          className="nav-link"
                          id="setting-profile-tab"
                          data-bs-toggle="pill"
                          data-bs-target="#setting-profile"
                          type="button"
                          role="tab"
                          aria-controls="setting-profile"
                          aria-selected="false"
                        >
                          Settings
                        </button>
                      </li>
                      <li className="nav-item" role="presentation">
                        <button
                          className="nav-link"
                          id="module-profile-tab"
                          data-bs-toggle="pill"
                          data-bs-target="#module-profile"
                          type="button"
                          role="tab"
                          aria-controls="module-profile"
                          aria-selected="false"
                        >
                          Course Modules
                        </button>
                      </li>
                    </ul>
                    <div className="tab-content" id="pills-tabContent">
                      <div
                        className="tab-pane fade show active"
                        id="view-home"
                        role="tabpanel"
                        aria-labelledby="view-home-tab"
                        tabindex="0"
                      >
                        <form action="">
                          <div className="row">
                            <div className=" col-xl-6 col-lg-6 col-md-6 col-sm-12 mt-3">
                              <div className="form-group course-name ">
                                <label for="fname"> Course Name</label>
                                <input type="text" id="fname" name="fname" />
                              </div>
                            </div>
                            <div className=" col-xl-6 col-lg-6 col-md-6 col-sm-12 margin-create">
                              <div className="form-group course-name ">
                                <div className="d-flex justify-content-between">
                                  <label for="topic"> Topic</label>
                                  <button className="btn-course-topi">
                                    +Add Topic
                                  </button>
                                </div>
                                <input type="text" id="topic" name="topic" />
                              </div>
                            </div>
                            <div className=" col-xl-6 col-lg-6 col-md-6 col-sm-12">
                              <div className="form-group course-name ">
                                <label for="fname"> Duration Start</label>
                                <input type="time" id="fname" name="fname" />
                              </div>
                            </div>
                            <div className=" col-xl-6 col-lg-6 col-md-6 col-sm-12">
                              <div className="form-group course-name ">
                                <label for="fname"> Duration End</label>
                                <input type="time" id="fname" name="fname" />
                              </div>
                            </div>
                            <div className=" col-xl-6 col-lg-6 col-md-6 col-sm-12">
                              <div className="form-group course-name ">
                                <label for="fname"> Course Code</label>
                                <input type="text" id="fname" name="fname" />
                              </div>
                            </div>
                            <div className=" col-xl-6 col-lg-6 col-md-6 col-sm-12">
                              <div className="form-group course-name ">
                                <label for="fname"> Credits</label>
                                <input type="text" id="fname" name="fname" />
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="course-name">
                                <h4>Description</h4>
                                <TextEditor />
                              </div>
                              <div className="course-name">
                                <h4>Objectives</h4>
                                <TextEditor />
                              </div>
                              <div className="course-name">
                                <h4>Format</h4>
                                <TextEditor />
                              </div>
                              <div className="course-name">
                                <h4>Learning Outcomes</h4>
                                <TextEditor />
                              </div>
                              <div className="course-name">
                                <h4>Course Join Link </h4>
                                <Link
                                  to="www.example.com/artgharana-course"
                                  target="_blank"
                                >
                                  www.example.com/artgharana-course
                                </Link>
                              </div>
                              <div className="course-name">
                                <h4>Learning Outcomes</h4>
                                <Attachment />
                              </div>
                              <div className="course-name">
                                <h4>Note</h4>
                                <textarea
                                  name=""
                                  id=""
                                  rows="4"
                                  cols="50"
                                ></textarea>
                              </div>

                              <div className=" course-flex pt-0">
                                <button
                                  type="button"
                                  className="btn bth-cancel  btn-save-availability"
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
                        </form>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="covered-profile"
                        role="tabpanel"
                        aria-labelledby="covered-profile-tab"
                        tabindex="0"
                      >
                        <button
                          className="btn-add-new mt-4"
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModal"
                        >
                          + Add Topic & Sub Topic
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
                              <div className="modal-create">
                                <h5 id="exampleModalLabel">
                                  Topic And Subtopic
                                </h5>
                              </div>
                              <div className="modal-body pt-0 ">
                                <div>
                                  <form action="">
                                    <div className="topic-Name form-group">
                                      <label for="fname1">Topic </label>
                                      <input
                                        type="text"
                                        id="fname1"
                                        name="fname1"
                                        placeholder="Topic"
                                      />
                                    </div>
                                    <div className="topic-Name form-group">
                                      <label>SubTopic </label>
                                      <div className="sub-topic">
                                        <h4>SubTopic</h4>
                                        <button className="btn-trash">
                                          <Trash />
                                        </button>
                                      </div>
                                      <div className="sub-topic">
                                        <h4>SubTopic</h4>
                                        <button className="btn-trash">
                                          <Trash />
                                        </button>
                                      </div>
                                      <div className="sub-topic">
                                        <h4>SubTopic</h4>
                                        <button className="btn-trash">
                                          <Trash />
                                        </button>
                                      </div>
                                    </div>
                                    <div>
                                      <button className="btn-course-create mt-3">
                                        +Add Subtopic
                                      </button>
                                    </div>
                                  </form>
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
                        <div>
                          <DragAndDrop />
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="setting-profile"
                        role="tabpanel"
                        aria-labelledby="setting-profile-tab"
                        tabindex="0"
                      >
                        <div>
                          <div className=" mt-4">
                            <div className="row">
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Delivery Mode</h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li>
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name="listGroupRadio"
                                        value=""
                                        id="firstRadio"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="firstRadio"
                                      >
                                        Self study(open)
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio"
                                        value=""
                                        id="secondRadio"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="secondRadio"
                                      >
                                        In-Campus
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio"
                                        value=""
                                        id="Conference"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="Conference"
                                      >
                                        Web-Conference
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio"
                                        value=""
                                        id="thirdRadio"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="thirdRadio"
                                      >
                                        Blended
                                      </label>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>instructor Plan</h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li>
                                      <div className="form-group">
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio1"
                                          value=""
                                          id="on"
                                        />
                                        <label
                                          className="form-check-label me-3"
                                          for="on"
                                        >
                                          No
                                        </label>
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio1"
                                          value=""
                                          id="yes"
                                        />
                                        <label
                                          className="form-check-label "
                                          for="yes"
                                        >
                                          Yes
                                        </label>
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Course Completion Rule</h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li className="">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name="listGroupRadio2"
                                        value=""
                                        id="seenCompleted"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="seenCompleted"
                                      >
                                        All Modules must be completed as per
                                        module completion criteria
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio2"
                                        value=""
                                        id="mayBeSeen"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="mayBeSeen"
                                      >
                                        Assesment plan must be completed
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio2"
                                        value=""
                                        id="mustBe"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="mustBe"
                                      >
                                        The assesment do not need to be
                                        pre-defined,they can be added as you go.
                                      </label>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Course Traversal Rule</h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li className="">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name="listGroupRadio3"
                                        value=""
                                        id="seenCompleted2"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="seenCompleted2"
                                      >
                                        Module must be seen and completed
                                        sequentially,based on completion
                                        criteria
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio3"
                                        value=""
                                        id="mayBeSeen2"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="mayBeSeen2"
                                      >
                                        Modules may be seen and complted in any
                                        order
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio3"
                                        value=""
                                        id="weekly"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="weekly"
                                      >
                                        Modules must be seen weekly
                                      </label>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Learner’s Access To Course Start </h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li className="">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name="listGroupRadio6"
                                        value=""
                                        id="seenCompleted3"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="seenCompleted3"
                                      >
                                        When course starts
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio6"
                                        value=""
                                        id="enroll"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="enroll"
                                      >
                                        Immediately after they enroll
                                      </label>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Learner’s Access To Course Start </h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li className="">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name="listGroupRadio5"
                                        value=""
                                        id="seenCompleted4"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="seenCompleted4"
                                      >
                                        When Course ends
                                      </label>
                                    </li>
                                    <li>
                                      <input
                                        className="form-check-input "
                                        type="radio"
                                        name="listGroupRadio5"
                                        value=""
                                        id="courseEnd"
                                      />
                                      <label
                                        className="form-check-label form-lable-day"
                                        for="courseEnd"
                                      >
                                        <input type="number" name="" id="" />
                                        days aster course ends
                                      </label>
                                    </li>

                                    <li className="">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        name="listGroupRadio5"
                                        value=""
                                        id="never"
                                      />
                                      <label
                                        className="form-check-label"
                                        for="never"
                                      >
                                        Never
                                      </label>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Display in course catalouge </h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li>
                                      <div className="form-group">
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio7"
                                          value=""
                                          id="yes1"
                                        />
                                        <label
                                          className="form-check-label me-3"
                                          for="yes1"
                                        >
                                          Yes
                                        </label>
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio7"
                                          value=""
                                          id="on1"
                                        />
                                        <label
                                          className="form-check-label "
                                          for="on1"
                                        >
                                          No
                                        </label>
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Grading Scheme </h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li>
                                      <div className="form-group form-group-select">
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio9"
                                          value=""
                                          id="yes3"
                                        />
                                        <label
                                          className="form-check-label me-3"
                                          for="yes3"
                                        >
                                          Yes
                                        </label>
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio9"
                                          value=""
                                          id="on3"
                                        />
                                        <label
                                          className="form-check-label me-3 "
                                          for="on3"
                                        >
                                          No
                                        </label>
                                        <select name="grages" id="grages">
                                          <option value="gradeA">
                                            Course completion grades (Grade A,
                                            Grade
                                          </option>
                                          <option value="gradeB">Saab</option>
                                          <option value="mercedes">
                                            Mercedes
                                          </option>
                                          <option value="gradeC">Audi</option>
                                        </select>
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Certification </h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li>
                                      <div className="form-check-label">
                                        No crtificate template configured.
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                <div className="delivery-mode text-end">
                                  <h4>Course Pricing </h4>
                                </div>
                              </div>
                              <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12">
                                <div className="delivery-mode">
                                  <ul>
                                    <li>
                                      <div className="form-group form-group-select">
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio10"
                                          value=""
                                          id="free"
                                        />
                                        <label
                                          className="form-check-label me-3"
                                          for="free"
                                        >
                                          Free Course
                                        </label>
                                        <input
                                          className="form-check-input"
                                          type="radio"
                                          name="listGroupRadio10"
                                          value=""
                                          id="paid"
                                        />
                                        <label
                                          className="form-check-label me-3 "
                                          for="paid"
                                        >
                                          Paid Course
                                        </label>
                                      </div>
                                    </li>
                                    <li>
                                      <div className="form-group form-group-select">
                                        <input
                                          className="form-check-input"
                                          type="checkbox"
                                          name="listGroupRadio10"
                                          value=""
                                          id="free-disply"
                                        />
                                        <label
                                          className="form-check-label me-3 "
                                          for="free-disply"
                                        >
                                          Display as free
                                        </label>
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="text-end">
                                  <button className="btn btn-save-modal">
                                    Save
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="tab-pane fade"
                        id="module-profile"
                        role="tabpanel"
                        aria-labelledby="module-profile-tab"
                        tabindex="0"
                      >
                        <div className="mt-4">
                          <div className="row">
                            <div className="col-12 col-xl-4 col-lg-4 col-md-12 mb-4"></div>
                            <div className="col-12 col-xl-8 col-lg-8 col-md-12 mb-4">
                              <div className="btn-con-flex">
                                <button className="btn-content">
                                  + Add Content
                                </button>
                                <button className="btn-criteria">
                                  Completion Criteria
                                </button>
                                <button className="btn-criteria mb-0">
                                  Mark as Complete <SquarePen />
                                </button>
                              </div>
                            </div>
                            <div className="col-4 mt-3">
                              <div className="create-course-pills">
                                <div
                                  className="nav flex-column nav-pills me-3"
                                  id="v-pills-tab"
                                  role="tablist"
                                  aria-orientation="vertical"
                                >
                                  <div className="nav-link modules-tab">
                                    <h5>Modules</h5>
                                    <button className="btn-chevron">
                                      + Add <ChevronDown />
                                    </button>
                                  </div>
                                  <button
                                    className="nav-link active"
                                    id="v-pills-basic-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-basic"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-basic"
                                    aria-selected="true"
                                  >
                                    Basic
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-theory-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-theory"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-theory"
                                    aria-selected="false"
                                  >
                                    Tabla Theory
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-gharanas-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-gharanas"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-gharanas"
                                    aria-selected="false"
                                  >
                                    Different Gharanas of tabla
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-vocabulary-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-vocabulary"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-vocabulary"
                                    aria-selected="false"
                                  >
                                    Music Vocabulary
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-bols-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-bols"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-bols"
                                    aria-selected="false"
                                  >
                                    Bols
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-patterns-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-patterns"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-patterns"
                                    aria-selected="false"
                                  >
                                    Bol Patterns
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-layakari-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-layakari"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-layakari"
                                    aria-selected="false"
                                  >
                                    Layakari
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-teentaal-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-teentaal"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-teentaal"
                                    aria-selected="false"
                                  >
                                    Taal Teentaal
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-dadra-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-dadra"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-dadra"
                                    aria-selected="false"
                                  >
                                    Taal dadra
                                  </button>
                                  <button
                                    className="nav-link"
                                    id="v-pills-keherva-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-keherva"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-keherva"
                                    aria-selected="false"
                                  >
                                    Taaal Keherva
                                  </button>
                                </div>
                              </div>
                            </div>
                            <div className="col-8 mt-3">
                              <div
                                className="tab-content"
                                id="v-pills-tabContent"
                              >
                                <div
                                  className="tab-pane fade show active"
                                  id="v-pills-basic"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-basic-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-theory"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-theory-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-gharanas"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-gharanas-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-vocabulary"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-vocabulary-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-bols"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-bols-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-patterns"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-patterns-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-layakari"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-layakari-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-teentaal"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-teentaal-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-dadra"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-dadra-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                                <div
                                  className="tab-pane fade"
                                  id="v-pills-keherva"
                                  role="tabpanel"
                                  aria-labelledby="v-pills-keherva-tab"
                                  tabindex="0"
                                >
                                  <>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Introduction to Tabla</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Part Of tabla 1</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Parts of tabla 2</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Taal</h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="intro-tab">
                                      <div>
                                        <h4>Laya </h4>
                                      </div>
                                      <div>
                                        <button className="btn-infro">
                                          <SquarePen />
                                        </button>
                                        <button className="btn-infro me-0">
                                          <Trash2 />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateCourse;
