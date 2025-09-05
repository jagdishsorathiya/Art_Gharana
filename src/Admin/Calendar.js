// import React, { useState } from "react";
// import { CircleChevronRight, CircleChevronLeft } from "lucide-react";
// const Calendar = () => {
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [selectedTime, setSelectedTime] = useState(null);

//   const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   const startOfWeek = new Date(selectedDate);
//   startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + 1);
//   const weekDates = Array.from({ length: 7 }, (_, i) => {
//     const date = new Date(startOfWeek);
//     date.setDate(startOfWeek.getDate() + i);
//     return date;
//   });

//   const timeSlots = [
//     "7:30 AM",
//     "8:30 AM",
//     "9:00 AM",
//     "9:30 AM",
//     "10:30 AM",
//     "11:30 AM",
//   ];

//   const handlePrevWeek = () => {
//     setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() - 7)));
//   };

//   const handleNextWeek = () => {
//     setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() + 7)));
//   };

//   return (
//     <div className="calendar-container">
//       <div className="week-navigation">
//         <button onClick={handlePrevWeek} className="nav-button">
//           <CircleChevronLeft />
//         </button>
//         <div className="week-dates">
//           {weekDates.map((date, index) => (
//             <div
//               key={index}
//               className={` day-label-main ${
//                 selectedDate.toDateString() === date.toDateString()
//                   ? "selected"
//                   : ""
//               }`}
//               onClick={() => setSelectedDate(date)}
//             >
//               <div className="day-label-container">
//                 <div className="day-label">{daysOfWeek[index]}</div>
//                 <div className="date-get">{date.getDate()} Feb</div>
//               </div>
//             </div>
//           ))}
//         </div>
//         <button onClick={handleNextWeek} className="nav-button">
//           <CircleChevronRight />
//         </button>
//       </div>

//       <div className="timezone-label">Europe/Amsterdam Time</div>
//       <div className="time-slots">
//         {timeSlots.map((time, index) => (
//           <button
//             key={index}
//             onClick={() => setSelectedTime(time)}
//             className={`time-slot ${
//               selectedTime === time ? "selected-time" : ""
//             }`}
//           >
//             {time}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Calendar;
import React, { useState } from "react";
import { CircleChevronRight, CircleChevronLeft } from "lucide-react";

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Calculate the start of the week (Monday)
  const startOfWeek = new Date(selectedDate);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + 1);
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  const timeSlots = [
    "7:30 AM",
    "8:30 AM",
    "9:00 AM",
    "9:30 AM",
    "10:30 AM",
    "11:30 AM",
  ];

  const handlePrevWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() - 7);
    setSelectedDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + 7);
    setSelectedDate(newDate);
  };

  // Get the current month and year for display
  const currentMonth = months[selectedDate.getMonth()];
  const currentYear = selectedDate.getFullYear();

  return (
    <div className="calendar-container">
      <div className="week-navigation">
        <button onClick={handlePrevWeek} className="nav-button">
          <CircleChevronLeft />
        </button>
        <div className="week-dates">
          {weekDates.map((date, index) => (
            <div
              key={index}
              className={`day-label-main ${
                selectedDate.toDateString() === date.toDateString()
                  ? "selected"
                  : ""
              }`}
              onClick={() => setSelectedDate(date)}
            >
              <div className="day-label-container">
                <div className="day-label">{daysOfWeek[index]}</div>
                <div className="date-get">
                  {date.getDate()} <br /> {months[date.getMonth()]}
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={handleNextWeek} className="nav-button">
          <CircleChevronRight />
        </button>
      </div>

      <div className="timezone-label">
        Europe/Amsterdam Time
        <span>
          <select name="min" id="min">
            <option value="meet">30 Min Meeting</option>
            <option value="saab">...</option>
          </select>
        </span>
      </div>
      <div className="time-slots">
        {timeSlots.map((time, index) => (
          <button
            key={index}
            onClick={() => setSelectedTime(time)}
            className={`time-slot ${
              selectedTime === time ? "selected-time" : ""
            }`}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
