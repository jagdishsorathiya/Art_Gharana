import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Search } from "lucide-react";

function TeacherStudent() {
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
            <div className="col-12 py-30">
              <div className="input-sub-flex">
                <div className="input-sub-sea">
                  <input type="text" placeholder="Subject" name="" id="" />
                </div>
                <div className="input-sub-sea">
                  <input type="search" placeholder="Search" name="" id="" />
                  <div className="search-icon-teach">
                    <Search />
                  </div>
                </div>
              </div>
              <div className="table-responsive table-student">
                <table className="table text-center">
                  <thead>
                    <tr>
                      <th>Student Name </th>
                      <th>No.Of Classes</th>
                      <th>Course</th>
                      <th>Class Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>xyz</td>
                      <td>1</td>
                      <td>Guitar</td>
                      <td>60 Min Private Class</td>
                    </tr>
                    <tr>
                      <td>Abc</td>
                      <td>3</td>
                      <td>Piano</td>
                      <td>40 Min Private Class</td>
                    </tr>
                    <tr>
                      <td>xyz</td>
                      <td>3</td>
                      <td>Piano</td>
                      <td>40 Min Private Class</td>
                    </tr>
                    <tr>
                      <td>xyz</td>
                      <td></td>
                      <td>Guitar</td>
                      <td>60 Min Private Class</td>
                    </tr>
                    <tr>
                      <td>Abc</td>
                      <td>3</td>
                      <td>Piano</td>
                      <td>40 Min Private Class</td>
                    </tr>
                    <tr>
                      <td>xyz</td>
                      <td>3</td>
                      <td>Piano</td>
                      <td>40 Min Private Class</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherStudent;
