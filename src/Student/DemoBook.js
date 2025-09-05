import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Calendar from "../Admin/Calendar";

function DemoBook() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  const [selectedCourse, setSelectedCourse] = useState("");
  const courses = [
    "DHOL",
    "DRUMS",
    "FLUTE",
    "TABLA",
    "HARMONIUM",
    "GUITAR",
    "PIANO",
    "UKELELE",
    "VIOLIN",
  ];

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
  };
  return (
    <div>
      <div className="progress-bar-bg">
        <div className="container">
          <div className="row">
            <div
              id="checkout-progress"
              className={`step-${currentStep} `}
              data-current-step={currentStep}
            >
              <div className="progress-bar">
                {[
                  "Student details",
                  "Student a Course",
                  "Pick a time slot",
                ].map((label, index) => {
                  const stepNum = index + 1;
                  return (
                    <div
                      key={stepNum}
                      className={`step step-${stepNum} ${
                        stepNum === currentStep
                          ? "active"
                          : stepNum < currentStep
                          ? "valid"
                          : ""
                      }`}
                    >
                      <span className={stepNum < currentStep ? "opaque" : ""}>
                        {stepNum}
                      </span>
                      <div
                        className={`fa fa-check ${
                          stepNum <= currentStep ? "" : "opaque"
                        }`}
                      ></div>
                      <div className="step-label">{label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-80">
        <div className="row">
          <div className="col-12">
            <div className="demo-header-border">
              {[1, 2, 3].map((num) => (
                <section
                  key={num}
                  id={`section${num}`}
                  className={`section${num}`}
                  style={{ display: currentStep === num ? "block" : "none" }}
                >
                  {num === 1 && (
                    <div>
                      <div>
                        <div className="demo-header">
                          <h3>Demo Class</h3>
                        </div>
                        <div className="demo-subheader">
                          <form action="">
                            <div className="">
                              <div className=" mb-2">
                                <label for="fname" className="form-label">
                                  First Name
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  id="fname"
                                />
                              </div>
                              <div className=" mb-2">
                                <label for="lname" className="form-label">
                                  Last Name
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  id="lname"
                                />
                              </div>
                              <div className=" mb-2">
                                <div className="row">
                                  <label
                                    for="inputPassword4"
                                    className="form-label"
                                  >
                                    Phone Number
                                  </label>
                                  <div className="col-3 pe-0">
                                    <select
                                      id="inputState"
                                      className="form-select"
                                    >
                                      <option selected>+91</option>
                                      <option>+92</option>
                                    </select>
                                  </div>
                                  <div className="col-9">
                                    <input
                                      type="tel"
                                      className="form-control"
                                      id="inputPassword4"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className=" mb-2">
                                <label for="lemail" className="form-label">
                                  Email
                                </label>
                                <input
                                  type="email"
                                  className="form-control"
                                  id="lemail"
                                />
                              </div>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}
                  {num === 2 && (
                    <div className="damo-pills">
                      <ul
                        className="nav nav-pills mb-3"
                        id="pills-tab"
                        role="tablist"
                      >
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link active"
                            id="nav-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane"
                            aria-selected="true"
                          >
                            Instrument
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab1"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane1"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane1"
                            aria-selected="true"
                          >
                            Vocals
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab2"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane2"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane2"
                            aria-selected="true"
                          >
                            Vocals
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab3"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane3"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane3"
                            aria-selected="true"
                          >
                            Dance
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab4"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane4"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane4"
                            aria-selected="true"
                          >
                            Chess
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab5"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane5"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane5"
                            aria-selected="true"
                          >
                            Fitness
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab6"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane6"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane6"
                            aria-selected="true"
                          >
                            Languages
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link"
                            id="nav-tab7"
                            data-bs-toggle="tab"
                            data-bs-target="#nav-tab-pane7"
                            type="button"
                            role="tab"
                            aria-controls="nav-tab-pane7"
                            aria-selected="true"
                          >
                            Art and Craft
                          </button>
                        </li>
                      </ul>
                      <div className="tab-content mt-5" id="myTabContent">
                        <div
                          className="tab-pane fade show active"
                          id="nav-tab-pane"
                          role="tabpanel"
                          aria-labelledby="nav-tab"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane1"
                          role="tabpanel"
                          aria-labelledby="nav-tab1"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane2"
                          role="tabpanel"
                          aria-labelledby="nav-tab2"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane3"
                          role="tabpanel"
                          aria-labelledby="nav-tab3"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane4"
                          role="tabpanel"
                          aria-labelledby="nav-tab4"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane5"
                          role="tabpanel"
                          aria-labelledby="nav-tab5"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane6"
                          role="tabpanel"
                          aria-labelledby="nav-tab6"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="nav-tab-pane7"
                          role="tabpanel"
                          aria-labelledby="nav-tab7"
                          tabindex="0"
                        >
                          <div className="row">
                            {courses.map((course) => (
                              <div
                                key={course}
                                className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-4"
                              >
                                <button
                                  className={`btn-course-dho ${
                                    selectedCourse === course ? "active" : ""
                                  }`}
                                  onClick={() => handleCourseClick(course)}
                                >
                                  {course}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {num === 3 && (
                    <div>
                      <div className="demo-header mb-4">
                        <h3>Pick your time slot</h3>
                      </div>
                      <div className="demo-header-country">
                        <p>
                          Country: <span>India(IN)</span>
                        </p>
                        <p>
                          Time Zone: <span>Asia/Kolkata</span>
                        </p>
                      </div>
                      <Calendar />
                    </div>
                  )}
                </section>
              ))}
              <div className="button-container">
                <button
                  className="btn btn-prev"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                >
                  Previous Step
                </button>
                {currentStep < 3 ? (
                  <button className="btn btn-next" onClick={handleNext}>
                    Next
                  </button>
                ) : (
                  <button className="btn btn-next"> Book a demo</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DemoBook;
