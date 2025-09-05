import React, { useState } from "react";
import Sidebar from "./Sidebar";
import ArtVideo from "../Video/art-gharana-teacher-portal.mp4";
import Bullet from "../Image/cources/ul.png";

function StudentCourseOverview() {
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

                  <div className="secondlist student-course">
                    <div className="bulett">
                      <h2>Learning Outcome</h2>
                    </div>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Ability to play a diverse repertoire of songs across
                          various genres.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Skill in utilizing different playing techniques, such
                          as fingerpicking,
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Understanding of music theory concepts and their
                          application to guitar
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Knowledge of different guitar styles and the ability
                          to adapt to different
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Improved improvisation skills and the ability to
                          create unique guitar parts.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Enhanced musical creativity and the capacity to
                          compose and arrange music f
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Effective practice strategies to continually develop
                          and refine guitar skills.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Confidence in performing in front of others and
                          participating in musical col
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />A deep appreciation and
                          enjoyment of playing the guitar as a means of self-e
                        </div>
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
                <div className="secondlist student-course">
                  <div>
                    <h2>Initial Grade</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Understanding Correct body posture (holding a guitar).
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to guitar parts.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Open string exercises
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Knowledge of different guitar styles and the ability
                          to adapt to different
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Chromatics Practice. ( Any 2)
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Learning C major Open Position.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Learning Tunes and rhymes.( for eg. Jingle Bells and
                          Happy Birthday)
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 1</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Chromatics Practice [Alternate Picking]
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to G major and Eminor Scale
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Learning Chord Progression of Gmajor and Eminor.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Learning Basic strumming pattern
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to music Theory. (Note Values)
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Practice with metronome
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Learning songs in Gmajor and E minor scales.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 2</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to accidentals (Sharps, Flats and
                          Naturals) Music Theory- Major scale.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to Staff Notation. ( notes on staff and
                          time signatures)
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Closed Position scales.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Learning Open Chords.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Playing broken chords.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Strumming practice on Metronome.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Playing Melodies & Songs.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 3</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Ear training.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Chromatics practice on different position.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          The meaning of accidentals Sharp, Flat, Natural signs,
                          half
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          and whole steps, Enharmonic, Interval.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Scale C, Am, G, Em ( New shapes).
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Syncopation practice with sight reading on Staff or
                          Indian notation
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />F and Bb Major and Minor
                          Chords Power Chords
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Chucking Technique
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Rhythm Guitar on beat 4/4, 3/4, 2/4.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Play Ionian and Mixolydian modes with exercises.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 4</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Knowledge about circle of 5th and circle of 4th.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Advanced chromatics practice
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Progressing with scale exercises and group chords
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Phrygian mode with exercises
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Sight-reading on staff notation or Indian notation
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Pentatonic scale 1st shape with exercises
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to suspended and seventh chords
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Rhythm guitar on 6/8 beats
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Bar chords concept and application
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Types of minor scales
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Playing melodies/songs
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 5</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Major and Minor chords arpeggios practice on different
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          positions and inversions.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Hammer on and Pull off Technique
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Progressing with Scale exercises and Group chords.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Progressing with Scale exercises and Group chords.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Two octaves scale playing on Major and Minor.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Legato and Staccato Technique apply on major and minor
                          scale.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Lydian modes with exercises.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Knowledge of Repeat marks, Articulations and Dynamics.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Playing chords with advanced strumming on 4/4, 3/4,
                          2/4, 6/8, 5/8
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Minor Pentatonic Scale 2nd Shape with exercises
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Play Melodies/ Songs
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 6</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Progressing with Power chord.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Pentonic Scales All Shapes and Exercises.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Scale Building Theory.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Mute, Palm muting, Bend and Release Technique.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Mixolydian mode and exercises.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Improvising on Major and Minor Pentatonic scales.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Introduction to Fingerpicking
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Improvise on Ionian, Dorian and Phrygian modes.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Sight reading on staff or Indian notation.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Strumming variation [Swing, Soul, Disco, Rock n roll,
                          4/4, 3/4, 2/4, 6/8, 5/8]
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Play Melodies/ Song
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="secondlist student-course">
                  <div>
                    <h2>Grade 7</h2>
                    <ul>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Blues scale with exercises
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Modes with exercises and chords.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Understanding Musical Form of Song(Eg: AABA, ABCB)
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Chord Building Theory
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Improvise on Blues scales.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Improvise on modes.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Sight reading on staff notation or Indian Notation.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Slide and Vibrato technique.
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Strumming Variation on Pattern [Reggae, Salsa, Latin
                          and]
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Bossa nova 4/4, 3/4, 2/4, 6/8, 5/8, 7/8]
                        </div>
                      </li>
                      <li>
                        <div className="bulett">
                          <img src={Bullet} alt="" />
                          Play Melodies/ Song
                        </div>
                      </li>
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

export default StudentCourseOverview;
