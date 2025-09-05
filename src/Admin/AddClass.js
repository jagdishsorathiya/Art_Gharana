import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import { CirclePlus } from "lucide-react";

function AddClass() {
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
                <Link to={"./../Classes"}>
                  <i className="fa-solid fa-angles-left"></i> Back to User
                </Link>
              </div>

              <div className="student-type-form">
                <h4>Add Class</h4>
                <form className="row g-3">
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
                        <label htmlFor="new_family">Regular Class</label>
                      </div>
                      <div className="student-type">
                        <input
                          type="radio"
                          id="existing_family"
                          name="family_type"
                          value="Existing"
                          onChange={() => setIsExistingFamily(true)} // Show Existing Family select
                        />
                        <label htmlFor="existing_family">Group Class</label>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-5">
                    <label for="inputState" className="form-label">
                      Credit Group
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected></option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-5">
                    <label for="inputStatetype" className="form-label">
                      Class Type
                    </label>
                    <select id="inputStatetype" className="form-select">
                      <option selected></option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-5">
                    <label for="inputStateCourse" className="form-label">
                      Course
                    </label>
                    <select id="inputStateCourse" className="form-select">
                      <option selected></option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-5">
                    <label for="inputStatetypesub" className="form-label">
                      Sub Category
                    </label>
                    <select id="inputStatetypesub" className="form-select">
                      <option selected></option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-10">
                    <label for="inputEmail10" className="form-label">
                      Starts
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="inputEmail10"
                    />
                  </div>
                  <div className="col-md-12">
                    <label for="inputEmailstart">End</label>
                  </div>
                  <div className="col-md-4 ">
                    <input
                      type="radio"
                      id="inputEmailstart1"
                      name="fav_language"
                      value="HTML"
                      className="form-check-input"
                    />
                    <label for="inputEmailstart1" className="form-label">
                      No Of Classes
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputEmailstart"
                    />
                  </div>
                  {isExistingFamily && (
                    <div className="col-md-4 ">
                      <label for="gropName1" className="form-label">
                        Group Name
                      </label>
                      <select id="gropName1" className="form-select">
                        <option selected></option>
                        <option>...</option>
                      </select>
                    </div>
                  )}
                  <div className="col-md-10">
                    <div className="btn-circlePlus">
                      <h5>Time Slots</h5>
                      <button className="btn-circlePlus">
                        <CirclePlus />
                      </button>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <select id="inputState" className="form-select">
                      <option selected>Monday</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select id="inputState" className="form-select">
                      <option selected>Start Time</option>
                      <option>08:30PM</option>
                      <option>08:35PM</option>
                      <option>08:36PM</option>
                      <option>08:37PM</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select id="inputState" className="form-select">
                      <option selected>End Time</option>
                      <option>08:30PM</option>
                      <option>08:35PM</option>
                      <option>08:36PM</option>
                      <option>08:37PM</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked1"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckChecked1"
                      >
                        Reserve Slots
                      </label>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <select id="inputState" className="form-select">
                      <option selected>Monday</option>
                      <option>...</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select id="inputState" className="form-select">
                      <option selected>Start Time</option>
                      <option>08:30PM</option>
                      <option>08:35PM</option>
                      <option>08:36PM</option>
                      <option>08:37PM</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select id="inputState" className="form-select">
                      <option selected>End Time</option>
                      <option>08:30PM</option>
                      <option>08:35PM</option>
                      <option>08:36PM</option>
                      <option>08:37PM</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckChecked2"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckChecked12"
                      >
                        Reserve Slots
                      </label>
                    </div>
                  </div>
                  <div className="col-md-6 ">
                    <input
                      type="radio"
                      id="inputEmailstart1"
                      name="fav_language"
                      value="HTML"
                      className="form-check-input"
                    />
                    <label for="inputEmailstart1" className="form-label">
                      End Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="inputEmailstart"
                    />
                  </div>
                  <div className="col-md-12">
                    <div className="web-conferencing">
                      <h5>Web Conferencing</h5>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="flexRadioDefault"
                        id="flexRadioDefaultnow"
                      />
                      <label
                        className="form-check-label"
                        for="flexRadioDefaultnow"
                      >
                        Assign Now
                      </label>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="flexRadioDefault"
                        id="flexRadioDefaultnow"
                      />
                      <label
                        className="form-check-label"
                        for="flexRadioDefaultnow"
                      >
                        Assign Now
                      </label>
                    </div>
                  </div>
                  <div className="col-md-5">
                    <select id="inputState" className="form-select">
                      <option selected>Select Web Conference Type</option>
                      <option>Select Web Conference Type</option>
                      <option>Select Web Conference Type</option>
                      <option>Select Web Conference Type</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <select id="inputState" className="form-select">
                      <option selected>Select Instructor</option>
                      <option>Select Instructor</option>
                      <option>Select Instructor</option>
                      <option>Select Instructor</option>
                    </select>
                  </div>
                  <div className="col-md-12">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckAvailable"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckAvailable"
                      >
                        Ignore instructor availability
                      </label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="cancel-save">
                      <Link className="btn btn-cancel">Cancel</Link>
                      <Link className="btn btn-save">Save</Link>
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
}

export default AddClass;
