// filepath: /C:/Users/User/Desktop/artGharana/src/Admin/Testimonials.js
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import Kathak from "../Image/Kathak.svg";
import ProfileOne from "../Image/ProfileOne.svg";
import ProfileTwo from "../Image/ProfileTwo.svg";

function Testimonials() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 993, // adjust as needed
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768, // adjust as needed
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 575, // adjust as needed
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="testimonials-container ">
      <Slider {...settings}>
        <div className="testimonials-slide">
          <div className="testimonials-main">
            <div className="testimonials-heading">
              <img src={Kathak} alt="" />
              <h3>Christopher White</h3>
            </div>
            <div className="testimonials-content">
              <h4>Christopher White</h4>
            </div>
            <div className="testimonials-read">
              <Link to="#">Read More</Link>
            </div>
          </div>
        </div>
        <div className="testimonials-slide">
          <div className="testimonials-main">
            <div className="testimonials-heading">
              <img src={ProfileTwo} alt="" />
              <h3>William Davis</h3>
            </div>
            <div className="testimonials-content">
              <h4>Christopher White</h4>
            </div>
            <div className="testimonials-read">
              <Link to="#">Read More</Link>
            </div>
          </div>
        </div>
        <div className="testimonials-slide">
          <div className="testimonials-main">
            <div className="testimonials-heading">
              <img src={ProfileOne} alt="" />
              <h3>Christopher White</h3>
            </div>
            <div className="testimonials-content">
              <h4>Christopher White</h4>
            </div>
            <div className="testimonials-read">
              <Link to="#">Read More</Link>
            </div>
          </div>
        </div>
      </Slider>
    </div>
  );
}

export default Testimonials;
// import React from "react";
// import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
// import { Carousel } from "react-responsive-carousel";

// function Testimonials() {
//   return (
//     <div>
//       <Carousel>
//         <div>
//           <img src="assets/1.jpeg" />
//           <p className="legend">Legend 1</p>
//         </div>
//         <div>
//           <img src="assets/2.jpeg" />
//           <p className="legend">Legend 2</p>
//         </div>
//         <div>
//           <img src="assets/3.jpeg" />
//           <p className="legend">Legend 3</p>
//         </div>
//       </Carousel>
//     </div>
//   );
// }

// export default Testimonials;
