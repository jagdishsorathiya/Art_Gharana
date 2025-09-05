import React from "react";
import Tabala from "../Image/Tabala.svg";
import Kathak from "../Image/Kathak.svg";

function StudentAccordion() {
  return (
    <div className="accordion-container">
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">
          <button
            type="button"
            data-bs-target="#collapseOne"
            aria-expanded="false"
            aria-controls="collapseOne"
            className="accordion-button collapsed"
            data-bs-toggle="collapse"
          >
            <div className="accordion-item-img">
              <img src={Tabala} className="img-fluid" alt="" />
              <h4>Tabala</h4>
            </div>
          </button>
          <div
            id="collapseOne"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body pe-0">
              <div className="accordion" id="accordionExample1">
                <div className="accordion-item">
                  <button
                    className="accordion-button accordion-btn1 collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse1"
                    aria-expanded="false"
                    aria-controls="collapse1"
                  >
                    <div className="accordion-item-img">
                      <h4>Module 1</h4>
                    </div>
                  </button>
                  <div
                    id="collapse1"
                    className="accordion-collapse collapse "
                    data-bs-parent="#accordionExample1"
                  >
                    <div className="accordion-body pe-0">
                      <div className="accordion" id="accordionExample3">
                        <div className="accordion-item mb-0">
                          <button
                            className="accordion-button accordion-btn2 collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapse3"
                            aria-expanded="false"
                            aria-controls="collapse3"
                          >
                            <div className="accordion-item-img">
                              <h4>Introduction to notes</h4>
                            </div>
                          </button>
                          <div
                            id="collapse3"
                            className="accordion-collapse collapse "
                            data-bs-parent="#accordionExample3"
                          >
                            <div className="accordion-body pe-0">
                              <div className="accordion" id="accordionExample4">
                                <div className="accordion-item ">
                                  <button
                                    className="accordion-button accordion-btn2 collapsed"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#collapse4"
                                    aria-expanded="false"
                                    aria-controls="collapse4"
                                  >
                                    <div className="accordion-item-img">
                                      <h4>Notes 1.pdf</h4>
                                    </div>
                                  </button>
                                  <div
                                    id="collapse4"
                                    className="accordion-collapse collapse "
                                    data-bs-parent="#accordionExample4"
                                  >
                                    <div className="accordion-body pe-0">
                                      <button className="notes-pdf-btn">
                                        Download Pdf
                                      </button>
                                    </div>
                                  </div>
                                </div>
                                <div className="accordion-item mb-0">
                                  <button
                                    className="accordion-button accordion-btn2 collapsed"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#collapse5"
                                    aria-expanded="false"
                                    aria-controls="collapse5"
                                  >
                                    <div className="accordion-item-img">
                                      <h4>Notes 2.pdf</h4>
                                    </div>
                                  </button>
                                  <div
                                    id="collapse5"
                                    className="accordion-collapse collapse "
                                    data-bs-parent="#accordionExample4"
                                  >
                                    <div className="accordion-body pe-0">
                                      <button className="notes-pdf-btn">
                                        Download1 Pdf
                                      </button>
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
                <div className="accordion-item">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse2"
                    aria-expanded="false"
                    aria-controls="collapse2"
                  >
                    <div className="accordion-item-img">
                      <h4>Basic Chords</h4>
                    </div>
                  </button>
                  <div
                    id="collapse2"
                    className="accordion-collapse collapse "
                    data-bs-parent="#accordionExample1"
                  >
                    <div className="accordion-body pe-0">
                      <div className="accordion" id="accordionExample7">
                        <div className="accordion-item mb-0">
                          <button
                            className="accordion-button accordion-btn2 collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapse7"
                            aria-expanded="false"
                            aria-controls="collapse7"
                          >
                            <div className="accordion-item-img">
                              <h4>Chords 2.pdf</h4>
                            </div>
                          </button>
                          <div
                            id="collapse7"
                            className="accordion-collapse collapse "
                            data-bs-parent="#accordionExample7"
                          >
                            <div className="accordion-body pe-0">
                              <button className="notes-pdf-btn">
                                Download Pdf
                              </button>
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
        <div className="accordion-item">
          <button
            type="button"
            data-bs-target="#collapse21"
            aria-expanded="false"
            aria-controls="collapse21"
            className="accordion-button collapsed"
            data-bs-toggle="collapse"
          >
            <div className="accordion-item-img">
              <img src={Kathak} className="img-fluid" alt="" />
              <h4>Kathak</h4>
            </div>
          </button>
          <div
            id="collapse21"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body pe-0">
              <div className="accordion" id="accordionExample22">
                <div className="accordion-item">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse22"
                    aria-expanded="false"
                    aria-controls="collapse22"
                  >
                    <div className="accordion-item-img">
                      <h4>Basic Chords</h4>
                    </div>
                  </button>
                  <div
                    id="collapse22"
                    className="accordion-collapse collapse "
                    data-bs-parent="#accordionExample22"
                  >
                    <div className="accordion-body pe-0">
                      <div className="accordion" id="accordionExample23">
                        <div className="accordion-item mb-0">
                          <button
                            className="accordion-button accordion-btn2 collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapse23"
                            aria-expanded="false"
                            aria-controls="collapse23"
                          >
                            <div className="accordion-item-img">
                              <h4>Chords 2.pdf</h4>
                            </div>
                          </button>
                          <div
                            id="collapse23"
                            className="accordion-collapse collapse "
                            data-bs-parent="#accordionExample23"
                          >
                            <div className="accordion-body pe-0">
                              <button className="notes-pdf-btn">
                                Download Pdf
                              </button>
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
        <div className="accordion-item mb-0">
          <button
            type="button"
            data-bs-target="#collapse31"
            aria-expanded="false"
            aria-controls="collapse31"
            className="accordion-button collapsed"
            data-bs-toggle="collapse"
          >
            <div className="accordion-item-img">
              <img src={Kathak} className="img-fluid" alt="" />
              <h4>Chess</h4>
            </div>
          </button>
          <div
            id="collapse31"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body pe-0">
              <div className="accordion" id="accordionExample28">
                <div className="accordion-item">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse32"
                    aria-expanded="false"
                    aria-controls="collapse32"
                  >
                    <div className="accordion-item-img">
                      <h4>Basic Chords</h4>
                    </div>
                  </button>
                  <div
                    id="collapse32"
                    className="accordion-collapse collapse "
                    data-bs-parent="#accordionExample28"
                  >
                    <div className="accordion-body pe-0">
                      <div className="accordion" id="accordionExample29">
                        <div className="accordion-item mb-0">
                          <button
                            className="accordion-button accordion-btn2 collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapse33"
                            aria-expanded="false"
                            aria-controls="collapse33"
                          >
                            <div className="accordion-item-img">
                              <h4>Chords 2.pdf</h4>
                            </div>
                          </button>
                          <div
                            id="collapse33"
                            className="accordion-collapse collapse "
                            data-bs-parent="#accordionExample29"
                          >
                            <div className="accordion-body pe-0">
                              <button className=" notes-pdf-btn">
                                Download Pdf
                              </button>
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
    </div>
  );
}

export default StudentAccordion;
