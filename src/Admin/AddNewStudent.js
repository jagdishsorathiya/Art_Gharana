import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";

const AddNewStudent = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isExistingFamily, setIsExistingFamily] = useState(false); // New state for Existing Family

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
        <div className="container">
          <div className="row">
            <div className="col-12 py-20">
              <div className="back-to-user">
                <Link to={"/"}>
                  <i className="fa-solid fa-angles-left"></i> Back to User
                </Link>
              </div>
              <div className="add-new-student">
                <h1>Add New Student</h1>
              </div>
              <div className="student-type-form">
                <h4>Student Type</h4>
                <form className="row g-3">
                  <div className="col-12 s-family">
                    <div className="student-type-flex">
                      <div className="student-type">
                        <input
                          type="radio"
                          id="adult"
                          name="student_type"
                          value="Adult"
                          defaultChecked
                        />
                        <label htmlFor="adult">Adult</label>
                      </div>
                      <div className="student-type">
                        <input
                          type="radio"
                          id="child"
                          name="student_type"
                          value="Child"
                        />
                        <label htmlFor="child">Child</label>
                      </div>
                    </div>
                    <p>This Student’s Family is a/an</p>
                  </div>
                  <div className="col-12 s-family">
                    <div className="student-type-flex">
                      <div className="student-type">
                        <input
                          type="radio"
                          id="new_family"
                          name="family_type"
                          value="New"
                          defaultChecked
                          onChange={() => setIsExistingFamily(false)} // Hide Existing Family select
                        />
                        <label htmlFor="new_family">New Family</label>
                      </div>
                      <div className="student-type">
                        <input
                          type="radio"
                          id="existing_family"
                          name="family_type"
                          value="Existing"
                          onChange={() => setIsExistingFamily(true)} // Show Existing Family select
                        />
                        <label htmlFor="existing_family">Existing Family</label>
                      </div>
                    </div>
                    <p>Creates a new account in Families & Invoices</p>
                  </div>
                  {isExistingFamily && (
                    <div className="col-12">
                      <div className="row">
                        <div className="col-md-6">
                          <label htmlFor="inputState" className="form-label">
                            Existing Family
                          </label>
                          <select id="inputState" className="form-select">
                            <option selected>Choose...</option>
                            <option>...</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="col-md-6">
                    <label for="inputEmail4" className="form-label">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputEmail4"
                    />
                  </div>
                  <div className="col-md-6">
                    <label for="inputPassword4" className="form-label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-6">
                    <label for="inputEmail4" className="form-label">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="inputEmail4"
                    />
                  </div>
                  <div className="col-md-3">
                    <label for="inputState" className="form-label">
                      Country
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label for="inputState" className="form-label">
                      Time Zone
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label for="inputEmail4" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="inputEmail4"
                    />
                  </div>
                  <div className="col-md-6">
                    <label for="inputPassword4" className="form-label">
                      Zip/Pin
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-3">
                    <label for="inputPassword4" className="form-label">
                      City
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-3">
                    <label for="inputPassword4" className="form-label">
                      State
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-6">
                    <div className="row">
                      <label for="inputPassword4" className="form-label">
                        Phone Number
                      </label>
                      <div className="col-4 pe-0">
                        <select id="inputState" className="form-select">
                          <option selected>+91</option>
                          <option>+92</option>
                        </select>
                      </div>
                      <div className="col-8">
                        <input
                          type="tel"
                          className="form-control"
                          id="inputPassword4"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckChecked"
                      >
                        <b>Same as Parent</b>
                      </label>
                    </div>
                  </div>
                  <hr className="mb-0" />
                  <div className="col-md-6">
                    <label for="inputEmail4" className="form-label">
                      Parent First Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputEmail4"
                    />
                  </div>
                  <div className="col-md-6">
                    <label for="inputPassword4" className="form-label">
                      Parent Last Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-6">
                    <label for="inputEmail4" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="inputEmail4"
                    />
                  </div>
                  <div className="col-md-6">
                    <div className="row">
                      <label for="inputPassword4" className="form-label">
                        Phone Number
                      </label>
                      <div className="col-2 pe-0">
                        <select id="inputState" className="form-select">
                          <option selected>+91</option>
                          <option>+92</option>
                        </select>
                      </div>
                      <div className="col-10">
                        <input
                          type="tel"
                          className="form-control"
                          id="inputPassword4"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <label for="inputState" className="form-label">
                      City
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-3">
                    <label for="inputState" className="form-label">
                      State
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-md-3">
                    <label for="inputState" className="form-label">
                      Country
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label for="inputState" className="form-label">
                      Time Zone
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label for="inputPassword4" className="form-label">
                      Zip/Pin
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="inputPassword4"
                    />
                  </div>
                  <div className="col-12">
                    <label
                      for="exampleFormControlTextarea1"
                      className="form-label"
                    >
                      Address Line 1
                    </label>
                    <textarea
                      className="form-control"
                      id="exampleFormControlTextarea1"
                      rows="3"
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <label
                      for="exampleFormControlTextarea1"
                      className="form-label"
                    >
                      Address Line 2
                    </label>
                    <textarea
                      className="form-control"
                      id="exampleFormControlTextarea1"
                      rows="3"
                    ></textarea>
                  </div>
                  <div className="col-md-4">
                    <label for="inputState" className="form-label">
                      Status
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label for="inputState" className="form-label">
                      Account Manager
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>...</option>
                    </select>
                  </div>
                  {!isExistingFamily && (
                    <div className="col-md-4">
                      <label
                        htmlFor="discountPercentage"
                        className="form-label"
                      >
                        Discount Percentage
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="discountPercentage"
                      />
                    </div>
                  )}
                  <div className="col-12">
                    <div className="cancel-save">
                      <Link
                        className="btn btn-cancel"
                        data-bs-toggle="modal"
                        data-bs-target="#Cancel"
                      >
                        Cancel
                      </Link>
                      <Link
                        className="btn btn-save"
                        data-bs-toggle="modal"
                        data-bs-target="#Save"
                      >
                        Save
                      </Link>
                    </div>
                  </div>
                  {/* Save Modal */}
                  <div
                    className="modal fade"
                    id="Save"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-dialog-centered">
                      <div className="modal-content">
                        <div className="modal-body p-0 success-shadow">
                          <div className="save-successfull">
                            <div className="check-icon-success">
                              <div className="success-icon">
                                <i className="fa-solid fa-circle-check"></i>
                              </div>
                              <div className="success-text">
                                <h3>Save Successfully</h3>
                                <p>Your Changes have been saved and applied.</p>
                              </div>
                            </div>
                            <div className="text-center">
                              <button
                                type="button"
                                className="btn btn-save-ok"
                                data-bs-dismiss="modal"
                              >
                                OK
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Cancel Modal */}
                  <div
                    className="modal fade"
                    id="Cancel"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-dialog-centered">
                      <div className="modal-content">
                        <div className="modal-body p-0 cancel-shadow">
                          <div className="save-cancelfull">
                            <div className="check-icon-cancel">
                              <div className="cancel-icon">
                                <i className="fa-solid fa-triangle-exclamation"></i>
                              </div>
                              <div className="cancel-text">
                                <h3>Error</h3>
                                <p>Your Changes have Not been saved.</p>
                              </div>
                            </div>
                            <div className="text-center">
                              <button
                                type="button"
                                className="btn btn-cancel-ok"
                                data-bs-dismiss="modal"
                              >
                                OK
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewStudent;
