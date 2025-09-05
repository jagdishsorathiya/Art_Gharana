import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import Piano from "../Image/cources/piano.png";
import Violin from "../Image/cources/violin.png";
import Guitar from "../Image/cources/guitar.png";
import Bharatnatyam from "../Image/cources/bharatnatyam.png";

function TeacherCourse() {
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
        <div className="rectangle">
          <div className="container-fluid py-20">
            <div className="nav-tabs">
              <div className="inner-tab">
                <ul
                  className="nav nav-pills mb-3"
                  id="pills-tab"
                  role="tablist"
                >
                  <li className="nav-item " role="presentation">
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
                      All Courses1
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
                      Instrument
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="pills-contact-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-contact"
                      type="button"
                      role="tab"
                      aria-controls="pills-contact"
                      aria-selected="false"
                    >
                      Vocal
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
                      Dance
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="pills-contact-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-contact"
                      type="button"
                      role="tab"
                      aria-controls="pills-contact"
                      aria-selected="false"
                    >
                      Art and Craft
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
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Piano} alt="" />
                          <h2>APB-Piano Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Bharatnatyam} alt="" />
                          <h2>ABB-Bharatanatyam Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-profile"
                  role="tabpanel"
                  aria-labelledby="pills-profile-tab"
                >
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Piano} alt="" />
                          <h2>APB-Piano Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Bharatnatyam} alt="" />
                          <h2>ABB-Bharatanatyam Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-contact"
                  role="tabpanel"
                  aria-labelledby="pills-contact-tab"
                >
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Piano} alt="" />
                          <h2>APB-Piano Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Bharatnatyam} alt="" />
                          <h2>ABB-Bharatanatyam Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-profile"
                  role="tabpanel"
                  aria-labelledby="pills-profile-tab"
                >
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Piano} alt="" />
                          <h2>APB-Piano Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Bharatnatyam} alt="" />
                          <h2>ABB-Bharatanatyam Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-contact"
                  role="tabpanel"
                  aria-labelledby="pills-contact-tab"
                >
                  <div className="row">
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Piano} alt="" />
                          <h2>APB-Piano Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Bharatnatyam} alt="" />
                          <h2>ABB-Bharatanatyam Beginner Course</h2>
                          <p>
                            A piano/keyboard is a musical instrument that
                            produces sound by striking strings.......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Guitar} alt="" />
                          <h2>AGI-Guitar Beginner Course</h2>
                          <p>
                            The guitar is a versatile musical instrument that
                            belongs to the string family..............
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-12 cards">
                      <div className="maincard">
                        <div className="innercard">
                          <img src={Violin} alt="" />
                          <h2>AVB-Violin Beginner Course</h2>
                          <p>
                            The violin is a stringed instrument with four
                            strings played with a bow. It has a hollow......
                          </p>
                          <h3>Topic Coverd</h3>
                          <div className="topics">
                            <a href="#">
                              <span>Initial</span>
                            </a>
                            <a href="#">
                              <span>Grade 1</span>
                            </a>
                            <a href="#">
                              <span>Grade 2</span>
                            </a>
                            <a href="#">
                              <span>Grade 3</span>
                            </a>
                            <a href="#">
                              <span>Grade 4</span>
                            </a>
                            <a href="#">
                              <span>Grade 5</span>
                            </a>
                            <a href="#">
                              <span>Grade 6</span>
                            </a>
                            <a href="#">
                              <span>Grade 7</span>
                            </a>
                          </div>
                          <div className="learmore">
                            <Link to={"/Student/StudentCourseOverview"}>
                              <button>
                                Learn More
                                <i className="fa-solid fa-arrow-right"></i>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherCourse;
