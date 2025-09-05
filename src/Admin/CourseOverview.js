import React, { useState } from "react";
// import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
// import Footer from "./Footer";
import ArtVideo from "../Video/art-gharana-teacher-portal.mp4";
import Bullet from "../Image/cources/ul.png";

function CourseOverview() {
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
        <div className="container-fluid mainoverview py-20">
          <div className="overview-topic">
            <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
              <li className="nav-item" role="presentation">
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
                  Overview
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
                  Topic Covered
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
              <div className="overview">
                <div className="artvideo">
                  <video controls>
                    <source src={ArtVideo} type="video/mp4" />
                  </video>
                </div>
                <div className="video-content">
                  <p>
                    The guitar is a versatile musical instrument that belongs to
                    the string family. It typically consists of a hollow body, a
                    neck, and strings that can be plucked or strummed to produce
                    sound. The guitar comes in various types, including
                    acoustic, electric, and classical, each with its own unique
                    characteristics and sound. It is widely used in various
                    genres of music, such as rock, pop, blues, and classical.
                    The guitar's rich tonal range and expressive capabilities
                    make it a popular choice for both beginners and professional
                    musicians alike.
                  </p>

                  <div className="firstlist">
                    <ul>
                      <li>
                        Learn how to properly hold and tune the guitar for
                        optimal sound production.
                      </li>
                      <li>
                        Understand music theory concepts, such as chords,
                        scales, and rhythm patterns, and apply them to guitar
                        playing.
                      </li>
                      <li>
                        Acquire essential playing techniques, such as
                        fingerpicking, strumming, and fretting
                      </li>
                    </ul>
                  </div>

                  <div className="secondlist">
                    <div className="bulett">
                      <img src={Bullet} alt="" />
                      <h2>Learning Outcome</h2>
                    </div>
                    <ul>
                      <li>
                        Ability to play a diverse repertoire of songs across
                        various genres.
                      </li>
                      <li>
                        Skill in utilizing different playing techniques, such as
                        fingerpicking,
                      </li>
                      <li>
                        Understanding of music theory concepts and their
                        application to guitar
                      </li>
                      <li>
                        Knowledge of different guitar styles and the ability to
                        adapt to different
                      </li>
                      <li>
                        Improved improvisation skills and the ability to create
                        unique guitar parts.
                      </li>
                      <li>
                        Enhanced musical creativity and the capacity to compose
                        and arrange music f
                      </li>
                      <li>
                        Effective practice strategies to continually develop and
                        refine guitar skills.
                      </li>
                      <li>
                        Confidence in performing in front of others and
                        participating in musical col
                      </li>
                      <li>
                        A deep appreciation and enjoyment of playing the guitar
                        as a means of self-e
                      </li>
                    </ul>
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
              <div className="cover-topic">
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Initial Grade</h2>
                    <ul>
                      <li>
                        Understanding Correct body posture (holding a guitar).
                      </li>
                      <li>Introduction to guitar parts.</li>
                      <li>Open string exercises</li>
                      <li>
                        Knowledge of different guitar styles and the ability to
                        adapt to different
                      </li>
                      <li>Chromatics Practice. ( Any 2)</li>
                      <li>Learning C major Open Position.</li>
                      <li>
                        Learning Tunes and rhymes.( for eg. Jingle Bells and
                        Happy Birthday)
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 1</h2>
                    <ul>
                      <li>Chromatics Practice [Alternate Picking]</li>
                      <li>Introduction to G major and Eminor Scale</li>
                      <li>Learning Chord Progression of Gmajor and Eminor.</li>
                      <li>Learning Basic strumming pattern</li>
                      <li>Introduction to music Theory. (Note Values)</li>
                      <li>Practice with metronome</li>
                      <li>Learning songs in Gmajor and E minor scales.</li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 2</h2>
                    <ul>
                      <li>
                        Introduction to accidentals (Sharps, Flats and Naturals)
                        Music Theory- Major scale.
                      </li>
                      <li>
                        Introduction to Staff Notation. ( notes on staff and
                        time signatures)
                      </li>
                      <li>Closed Position scales.</li>
                      <li>Learning Open Chords.</li>
                      <li>Playing broken chords.</li>
                      <li>Strumming practice on Metronome.</li>
                      <li>Playing Melodies & Songs.</li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 3</h2>
                    <ul>
                      <li>Ear training.</li>
                      <li>Chromatics practice on different position.</li>
                      <li>
                        The meaning of accidentals Sharp, Flat, Natural signs,
                        half
                      </li>
                      <li>and whole steps, Enharmonic, Interval.</li>
                      <li>Scale C, Am, G, Em ( New shapes).</li>
                      <li>
                        Syncopation practice with sight reading on Staff or
                        Indian notation
                      </li>
                      <li>F and Bb Major and Minor Chords Power Chords</li>
                      <li>Chucking Technique</li>
                      <li>Rhythm Guitar on beat 4/4, 3/4, 2/4.</li>
                      <li>Play Ionian and Mixolydian modes with exercises.</li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 4</h2>
                    <ul>
                      <li>Knowledge about circle of 5th and circle of 4th.</li>
                      <li>Advanced chromatics practice</li>
                      <li>Progressing with scale exercises and group chords</li>
                      <li>Phrygian mode with exercises</li>
                      <li>
                        Sight-reading on staff notation or Indian notation
                      </li>
                      <li>Pentatonic scale 1st shape with exercises</li>
                      <li>Introduction to suspended and seventh chords</li>
                      <li>Rhythm guitar on 6/8 beats</li>
                      <li>Bar chords concept and application</li>
                      <li>Types of minor scales</li>
                      <li>Playing melodies/songs</li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 5</h2>
                    <ul>
                      <li>
                        Major and Minor chords arpeggios practice on different
                      </li>
                      <li>positions and inversions.</li>
                      <li>Hammer on and Pull off Technique</li>
                      <li>
                        Progressing with Scale exercises and Group chords.
                      </li>
                      <li>
                        Progressing with Scale exercises and Group chords.
                      </li>
                      <li>Two octaves scale playing on Major and Minor.</li>
                      <li>
                        Legato and Staccato Technique apply on major and minor
                        scale.
                      </li>
                      <li>Lydian modes with exercises.</li>
                      <li>
                        Knowledge of Repeat marks, Articulations and Dynamics.
                      </li>
                      <li>
                        Playing chords with advanced strumming on 4/4, 3/4, 2/4,
                        6/8, 5/8
                      </li>
                      <li>Minor Pentatonic Scale 2nd Shape with exercises</li>
                      <li>Play Melodies/ Songs</li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 6</h2>
                    <ul>
                      <li>Progressing with Power chord.</li>
                      <li>Pentonic Scales All Shapes and Exercises.</li>
                      <li>Scale Building Theory.</li>
                      <li>Mute, Palm muting, Bend and Release Technique.</li>
                      <li>Mixolydian mode and exercises.</li>
                      <li>Improvising on Major and Minor Pentatonic scales.</li>
                      <li>Introduction to Fingerpicking</li>
                      <li>Improvise on Ionian, Dorian and Phrygian modes.</li>
                      <li>Sight reading on staff or Indian notation.</li>
                      <li>
                        Strumming variation [Swing, Soul, Disco, Rock n roll,
                        4/4, 3/4, 2/4, 6/8, 5/8]
                      </li>
                      <li>Play Melodies/ Song</li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist">
                  <div className="bulett">
                    <img src={Bullet} alt="" />
                  </div>
                  <div>
                    <h2>Grade 7</h2>
                    <ul>
                      <li>Blues scale with exercises</li>
                      <li>Modes with exercises and chords.</li>
                      <li>
                        Understanding Musical Form of Song(Eg: AABA, ABCB)
                      </li>
                      <li>Chord Building Theory</li>
                      <li>Improvise on Blues scales.</li>
                      <li>Improvise on modes.</li>
                      <li>
                        Sight reading on staff notation or Indian Notation.
                      </li>
                      <li>Slide and Vibrato technique.</li>
                      <li>
                        Strumming Variation on Pattern [Reggae, Salsa, Latin
                        and]
                      </li>
                      <li>Bossa nova 4/4, 3/4, 2/4, 6/8, 5/8, 7/8]</li>
                      <li>Play Melodies/ Song</li>
                    </ul>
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

export default CourseOverview;
