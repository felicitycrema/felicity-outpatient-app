import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { doctors, currencySymbol } = useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState(null);
  const [relatedDocs, setRelatedDocs] = useState([]);

  // fetch doctor info
  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo || null);
  };

  // generate available slots
  const getAvailableSlots = async () => {
    setDocSlots([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (i === 0) {
        currentDate.setHours(
          currentDate.getHours() + 1 >= 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  // handle booking
  const handleBooking = () => {
    const selectedDay = docSlots[slotIndex][0]?.datetime;
    const selectedDate = selectedDay
      ? selectedDay.toLocaleDateString()
      : "Unknown";
    alert(
      `Appointment booked with ${docInfo.name} on ${selectedDate} at ${slotTime}`
    );
  };

  // load doctor info
  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  // generate slots when doctor loaded
  useEffect(() => {
    if (docInfo) {
      getAvailableSlots();

      // populate related doctors
      const related = doctors.filter(
        (doc) =>
          doc.speciality === docInfo.speciality && doc._id !== docInfo._id
      );
      setRelatedDocs(related);
    }
  }, [docInfo]);

  if (!docInfo) {
    return (
      <p className="text-center mt-10 text-gray-600">Loading doctor info...</p>
    );
  }

  return (
    <div>
      {/* -----------------Doctor Details---------------- */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="bg-blue-300 w-full sm:max-w-72 rounded-lg overflow-hidden">
          <img
            src={docInfo.image || assets.profile_pic}
            alt={docInfo.name || "Doctor"}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 border border-gray-300 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
          <div>
            <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
              {docInfo.name || "N/A"}
              <img className="w-5" src={assets.verified_icon} alt="verified" />
            </p>

            <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
              <p>
                {docInfo.degree || "N/A"} - {docInfo.speciality || "N/A"}
              </p>
              <button className="py-0.5 px-2 border text-xs rounded-full">
                {docInfo.experience || "N/A"}
              </button>
            </div>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
              <p>About</p>
              <img src={assets.info_icon} alt="info" className="w-4 h-4" />
            </div>
            <p className="text-sm text-gray-900 max-w-[700px] mt-1">
              {docInfo.about || "No information available."}
            </p>
          </div>

          <p className="mt-4 text-gray-500 font-medium ">
            Appointment fee:{" "}
            <span className="text-gray-600">
              {currencySymbol}
              {docInfo.fees ? `${docInfo.fees}` : "N/A"}
            </span>
          </p>
        </div>
      </div>

      {/* ---------------------Booking slots------------------------- */}
      <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
        <p>Booking slots</p>
        <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4 pb-2">
          {docSlots.length > 0 &&
            docSlots.map((item, index) => (
              <div
                onClick={() => {
                  setSlotIndex(index);
                  setSlotTime(null);
                }}
                key={index}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                  slotIndex === index
                    ? "bg-blue-300 text-white"
                    : "border border-gray-200"
                }`}
              >
                <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            ))}
        </div>

        {/* Time slots for selected day */}
        <div className="flex gap-3 flex-wrap mt-6">
          {docSlots[slotIndex] &&
            docSlots[slotIndex].map((slot, idx) => (
              <div
                key={idx}
                onClick={() => setSlotTime(slot.time)}
                className={`px-4 py-2 rounded-full cursor-pointer text-sm ${
                  slotTime === slot.time
                    ? "bg-blue-500 text-white"
                    : "border border-gray-300 text-gray-700"
                }`}
              >
                {slot.time}
              </div>
            ))}
        </div>

        {slotTime && (
          <p className="mt-4 text-sm text-green-600">
            Selected Appointment:{" "}
            <span className="font-medium">{slotTime}</span>
          </p>
        )}

        {/* Book button */}
        <button
          onClick={handleBooking}
          disabled={!slotTime}
          className={`mt-6 px-6 py-3 rounded-lg font-medium transition ${
            slotTime
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-600 cursor-not-allowed"
          }`}
        >
          Book Appointment
        </button>
      </div>

      {/* ---------------------Listing Related Doctors------------------------- */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      
      
{/* //       <RelatedDoctors
//   title={`Other ${docInfo.speciality} Doctors`}
//   doctors={relatedDocs}
// /> */}
      {/* {relatedDocs.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Other {docInfo.speciality} Doctors
          </h2>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedDocs.map((item, index) => (
              <div
                onClick={() => navigate(`/appointment/${item._id}`)}
                key={index}
                className="border-blue-200 rounded-xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center cursor-pointer"
              >
                <img
                  src={item.image || assets.profile_pic}
                  alt={item.name}
                  className="object-cover bg-blue-50 mb-2"
                />

                {/* Availability */}
                {/* <div className="flex items-center justify-center gap-2 text-green-500 text-sm mb-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <p>Available</p>
                </div>

                {/* Doctor Info */}
                {/* <p className="font-semibold text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-600">{item.speciality}</p>
              </div> */}
            {/* ))} 
          </div>
        </div> */}
      {/* )}  */}
    </div>
  );
};

export default Appointment;

// import React, { useContext, useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";

// const Appointment = () => {
//   const { docId } = useParams();
//   const { doctors, currencySymbol } = useContext(AppContext);
//   const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

//   const [docInfo, setDocInfo] = useState(null);
//   const [docSlots, setDocSlots] = useState([]);
//   const [slotIndex, setSlotIndex] = useState(0);
//   const [slotTime, setSlotTime] = useState(null);

//   // fetch doctor info
//   const fetchDocInfo = async () => {
//     const docInfo = doctors.find((doc) => doc._id === docId);
//     setDocInfo(docInfo || null);
//   };

//   // generate available slots
//   const getAvailableSlots = async () => {
//     setDocSlots([]);
//     let today = new Date();

//     for (let i = 0; i < 7; i++) {
//       let currentDate = new Date(today);
//       currentDate.setDate(today.getDate() + i);

//       let endTime = new Date(currentDate);
//       endTime.setHours(21, 0, 0, 0);

//       if (i === 0) {
//         currentDate.setHours(
//           currentDate.getHours() + 1 >= 10 ? currentDate.getHours() + 1 : 10
//         );
//         currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
//       } else {
//         currentDate.setHours(10, 0, 0, 0);
//       }

//       let timeSlots = [];
//       while (currentDate < endTime) {
//         let formattedTime = currentDate.toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         });

//         timeSlots.push({
//           datetime: new Date(currentDate),
//           time: formattedTime,
//         });

//         currentDate.setMinutes(currentDate.getMinutes() + 30);
//       }

//       setDocSlots((prev) => [...prev, timeSlots]);
//     }
//   };

//   // handle booking
//   const handleBooking = () => {
//     const selectedDay = docSlots[slotIndex][0]?.datetime;
//     const selectedDate = selectedDay
//       ? selectedDay.toLocaleDateString()
//       : "Unknown";
//     console.log("Booking Appointment:", {
//       doctor: docInfo.name,
//       date: selectedDate,
//       time: slotTime,
//     });
//     alert(
//       `Appointment booked with ${docInfo.name} on ${selectedDate} at ${slotTime}`
//     );
//   };

//   useEffect(() => {
//     fetchDocInfo();
//   }, [doctors, docId]);

//   useEffect(() => {
//     if (docInfo) getAvailableSlots();
//   }, [docInfo]);

//   if (!docInfo) {
//     return (
//       <p className="text-center mt-10 text-gray-600">Loading doctor info...</p>
//     );
//   }

//   return (
//     <div>
//       {/* -----------------Doctor Details---------------- */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         <div className="bg-blue-300 w-full sm:max-w-72 rounded-lg overflow-hidden">
//           <img
//             src={docInfo.image || assets.profile_pic}
//             alt={docInfo.name || "Doctor"}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         <div className="flex-1 border border-gray-300 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
//           <div>
//             <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
//               {docInfo.name || "N/A"}
//               <img className="w-5" src={assets.verified_icon} alt="verified" />
//             </p>

//             <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
//               <p>
//                 {docInfo.degree || "N/A"} - {docInfo.speciality || "N/A"}
//               </p>
//               <button className="py-0.5 px-2 border text-xs rounded-full">
//                 {docInfo.experience || "N/A"}
//               </button>
//             </div>
//           </div>

//           <div className="mt-3">
//             <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
//               <p>About</p>
//               <img src={assets.info_icon} alt="info" className="w-4 h-4" />
//             </div>
//             <p className="text-sm text-gray-900 max-w-[700px] mt-1">
//               {docInfo.about || "No information available."}
//             </p>
//           </div>

//           <p className="mt-4 text-gray-500 font-medium ">
//             Appointment fee:{" "}
//             <span className="text-gray-600">
//               {currencySymbol}
//               {docInfo.fees ? `${docInfo.fees}` : "N/A"}
//             </span>
//           </p>
//         </div>
//       </div>

//       {/* ---------------------Booking slots------------------------- */}
//       <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
//         <p>Booking slots</p>
//         <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4 pb-2">
//           {docSlots.length > 0 &&
//             docSlots.map((item, index) => (
//               <div
//                 onClick={() => {
//                   setSlotIndex(index);
//                   setSlotTime(null);
//                 }}
//                 key={index}
//                 className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
//                   slotIndex === index
//                     ? "bg-blue-300 text-white"
//                     : "border border-gray-200"
//                 }`}
//               >
//                 <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
//                 <p>{item[0] && item[0].datetime.getDate()}</p>
//               </div>
//             ))}
//         </div>

//         {/* Time slots for selected day */}
//         <div className="flex gap-3 flex-wrap mt-6">
//           {docSlots[slotIndex] &&
//             docSlots[slotIndex].map((slot, idx) => (
//               <div
//                 key={idx}
//                 onClick={() => setSlotTime(slot.time)}
//                 className={`px-4 py-2 rounded-full cursor-pointer text-sm ${
//                   slotTime === slot.time
//                     ? "bg-blue-500 text-white"
//                     : "border border-gray-300 text-gray-700"
//                 }`}
//               >
//                 {slot.time}
//               </div>
//             ))}
//         </div>

//         {slotTime && (
//           <p className="mt-4 text-sm text-green-600">
//             Selected Appointment:{" "}
//             <span className="font-medium">{slotTime}</span>
//           </p>
//         )}

//         {/* Book button */}
//         <button
//           onClick={handleBooking}
//           disabled={!slotTime}
//           className={`mt-6 px-6 py-3 rounded-lg font-medium transition ${
//             slotTime
//               ? "bg-blue-600 text-white hover:bg-blue-700"
//               : "bg-gray-300 text-gray-600 cursor-not-allowed"
//           }`}
//         >
//           Book Appointment
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Appointment;

// import React, { useContext, useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";

// const Appointment = () => {
//   const { docId } = useParams();
//   const { doctors, currencySymbol } = useContext(AppContext);
//   const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

//   const [docInfo, setDocInfo] = useState(null);
//   const [docSlots, setDocSlots] = useState([]);
//   const [slotIndex, setSlotIndex] = useState(0);
//   const [slotTime, setSlotTime] = useState("");

//   // Fetch doctor info
//   const fetchDocInfo = () => {
//     const foundDoc = doctors.find((doc) => doc._id === docId);
//     setDocInfo(foundDoc || null);
//   };

//   // Generate available slots for 7 days
//   const getAvailableSlots = () => {
//     setDocSlots([]);
//     let today = new Date();

//     for (let i = 0; i < 7; i++) {
//       let currentDate = new Date(today);
//       currentDate.setDate(today.getDate() + i);

//       // End time for the day (9 PM)
//       let endTime = new Date(currentDate);
//       endTime.setHours(21, 0, 0, 0);

//       // Start time
//       if (i === 0) {
//         // For today, start 1 hour from now (or at 10 AM if earlier)
//         const now = new Date();
//         currentDate.setHours(Math.max(now.getHours() + 1, 10));
//         currentDate.setMinutes(now.getMinutes() > 30 ? 30 : 0);
//       } else {
//         // Other days start at 10 AM
//         currentDate.setHours(10, 0, 0, 0);
//       }

//       let timeSlots = [];
//       while (currentDate < endTime) {
//         let formattedTime = currentDate.toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         });

//         timeSlots.push({
//           datetime: new Date(currentDate),
//           time: formattedTime,
//         });

//         currentDate.setMinutes(currentDate.getMinutes() + 30);
//       }

//       setDocSlots((prev) => [...prev, timeSlots]);
//     }
//   };

//   useEffect(() => {
//     fetchDocInfo();
//   }, [doctors, docId]);

//   useEffect(() => {
//     if (docInfo) {
//       getAvailableSlots();
//     }
//   }, [docInfo]);

//   useEffect(() => {
//     console.log("Generated slots:", docSlots);
//   }, [docSlots]);

//   if (!docInfo) {
//     return (
//       <p className="text-center mt-10 text-gray-600">Loading doctor info...</p>
//     );
//   }

//   return (
//     <div>
//       {/* -----------------Doctor Details---------------- */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         {/* Doctor Image */}
//         <div className="bg-blue-300 w-full sm:max-w-72 rounded-lg overflow-hidden">
//           <img
//             src={docInfo.image || assets.profile_pic}
//             alt={docInfo.name || "Doctor"}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Doctor Info */}
//         <div className="flex-1 border border-gray-300 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
//           <div>
//             <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
//               {docInfo.name || "N/A"}
//               <img className="w-5" src={assets.verified_icon} alt="verified" />
//             </p>

//             <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
//               <p>
//                 {docInfo.degree || "N/A"} - {docInfo.speciality || "N/A"}
//               </p>
//               <button className="py-0.5 px-2 border text-xs rounded-full">
//                 {docInfo.experience || "N/A"}
//               </button>
//             </div>
//           </div>

//           {/* Doctor About */}
//           <div className="mt-3">
//             <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
//               <p>About</p>
//               <img src={assets.info_icon} alt="info" className="w-4 h-4" />
//             </div>
//             <p className="text-sm text-gray-900 max-w-[700px] mt-1">
//               {docInfo.about || "No information available."}
//             </p>
//           </div>

//           <p className="mt-4 text-gray-500 font-medium ">
//             Appointment fee:{" "}
//             <span className="text-gray-600">
//               {currencySymbol}
//               {docInfo.fees ? `${docInfo.fees}` : "N/A"}
//             </span>
//           </p>
//         </div>
//       </div>

//       {/* ---------------------Booking slots------------------------- */}
//       <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
//         <p>Booking slots</p>
//         <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
//           {docSlots.length > 0 &&
//             docSlots.map((daySlots, index) => (
//               <div
//                 onClick={() => setSlotIndex(index)}
//                 key={index}
//                 className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
//                   slotIndex === index
//                     ? "bg-blue-300 text-white"
//                     : "border border-gray-200"
//                 }`}
//               >
//                 <p>
//                   {daySlots[0] && daysOfWeek[daySlots[0].datetime.getDay()]}
//                 </p>
//                 <p>{daySlots[0] && daySlots[0].datetime.getDate()}</p>
//               </div>
//             ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Appointment;

// import React, { useContext, useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";

// const Appointment = () => {
//   const { docId } = useParams();
//   const { doctors, currencySymbol } = useContext(AppContext);
//   const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

//   const [docInfo, setDocInfo] = useState(null);
//   const [docSlots, setDocSLots] = useState([])
//   const [slotIndex, setSlotIndex] = useState(0)
//   const [slotTime, setSlotTime] = useState('')

//   const fetchDocInfo = async () => {
//     const docInfo = doctors.find(doc => doc._id === docId)
//     setDocInfo(docInfo)
//     // console.log(docInfo)
//   }

//   const getAvailableSlots = async () => {
//     setDocSLots([])

//     // getting current date
//     let today = new Date()

//     for (let i = 0; i < 7; i++){
//       // getting date with index
//       let currentDate = new Date(today)
//     currentDate.setDate(today.getDate() + i)
//   }

//   // setting end time of the date with index
//   let endTime = new Date()
//   endTime.setDate(today.getDate() + i)
//   endTime.setHours(21, 0, 0, 0)

//   // setting hours
//   if (today.getDate() === currentDate.getDate()) {
//     currentDate.setHours(currentDate.getHours() + 1 : 10)
//     currentDate.setMinutes(currentDate.getMnutes() > 30 ? 30 : 0)
//   } else {
//     currentDate.setHours(10)
//     currentDate.setMinutes(0)
//   }

//   let timeSlots = []

//   while (currentDate < endTime) {
//     let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

//     // add slot to array
//     timeSlots.push({
//       datetime: new Date(currentDate),
//       time: formattedTime
//     })

//     // Increment current time by 30 minutes
//     currentDate.setMinutes(currentDate.getMinutes() + 30)
//   }

//   setDocSLots(prev => ([...prev, timeSlots]))

// }

//   // useEffect(() => {
//   //   if (doctors && doctors.length > 0) {
//   //     const foundDoc = doctors.find((doc) => doc._id === docId);
//   //     setDocInfo(foundDoc || null);
//   //   }
// // }, [doctors, docId]);

// useEffect(() => {
//   fetchDocInfo()
// },[doctors, docId])

// useEffect(() => {
//     getAvailableSlots()
// },[docInfo])

// useEffect(() => {
//     console.logdocSlots()
// }, [docInfo])

//   if (!docInfo) {
//     return (
//       <p className="text-center mt-10 text-gray-600">Loading doctor info...</p>
//     );
//   }

//   return (
//     <div>
//       {/* -----------------Doctor Details---------------- */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         {/* Doctor Image */}
//         <div className="bg-blue-300 w-full sm:max-w-72 rounded-lg overflow-hidden">
//           <img
//             src={docInfo.image || assets.profile_pic}
//             alt={docInfo.name || "Doctor"}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Doctor Info */}
//         <div className="flex-1 border border-gray-300 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
//           <div>
//             <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
//               {docInfo.name || "N/A"}
//               <img className="w-5" src={assets.verified_icon} alt="verified" />
//             </p>

//             <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
//               <p>
//                 {docInfo.degree || "N/A"} - {docInfo.speciality || "N/A"}
//               </p>
//               <button className="py-0.5 px-2 border text-xs rounded-full">
//                 {docInfo.experience || "N/A"}
//               </button>
//             </div>
//           </div>

//           {/* Doctor About */}
//           <div className="mt-3">
//             <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
//               <p>About</p>
//               <img src={assets.info_icon} alt="info" className="w-4 h-4" />
//             </div>
//             <p className="text-sm text-gray-900 max-w-[700px] mt-1">
//               {docInfo.about || "No information available."}
//             </p>
//           </div>

//           <p className="mt-4 text-gray-500 font-medium ">
//             Appointment fee:
//             <span className="text-gray-600">{currencySymbol }{docInfo.fees ? `${docInfo.fees}` : "N/A"}</span>
//           </p>
//         </div>
//       </div>

//       {/* ---------------------Booking slots------------------------- */}
//       <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
//         <p>Booking slots</p>
//         <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
//           {
//             docSlots.length && docSlots.map((item, index) => (
//               <div onClick={()=> setSlotIndex(index)} key={index} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-blue-300 text-white' : 'border border-gray-200'}`}>
//                 <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
//                 <p>{item[0] && item[0].datetime.getDay()}</p>
//               </div>
//             ))

//           }
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Appointment;

// import React, { useContext, useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";

// const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// const Appointment = () => {
//   const { docId } = useParams();
//   const { doctors, currencySymbol } = useContext(AppContext);

//   const [docInfo, setDocInfo] = useState(null);
//   const [docSlots, setDocSlots] = useState([]);
//   const [selectedSlot, setSelectedSlot] = useState(null);

//   // Find doctor by ID
//   useEffect(() => {
//     if (doctors && doctors.length > 0) {
//       const foundDoc = doctors.find((doc) => doc._id === docId);
//       setDocInfo(foundDoc || null);
//     }
//   }, [doctors, docId]);

//   // Generate next 7 days of slots
//   useEffect(() => {
//     if (!docInfo) return;

//     const slots = [];
//     const today = new Date();
//     const times = ["09:00", "11:00", "14:00"]; // example times

//     for (let i = 0; i < 7; i++) {
//       const date = new Date(today);
//       date.setDate(today.getDate() + i);

//       const daySlots = times.map((time) => {
//         const [hours, minutes] = time.split(":");
//         const slotDate = new Date(date);
//         slotDate.setHours(hours, minutes, 0, 0);
//         return { datetime: slotDate };
//       });

//       slots.push(daySlots);
//     }

//     setDocSlots(slots);
//   }, [docInfo]);

//   if (!docInfo) {
//     return (
//       <p className="text-center mt-10 text-gray-600">Loading doctor info...</p>
//     );
//   }

//   const now = new Date();

//   return (
//     <div>
//       {/* -----------------Doctor Details---------------- */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         <div className="bg-blue-300 w-full sm:max-w-72 rounded-lg overflow-hidden">
//           <img
//             src={docInfo.image || assets.profile_pic}
//             alt={docInfo.name || "Doctor"}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         <div className="flex-1 border border-gray-300 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
//           <div>
//             <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
//               {docInfo.name || "N/A"}
//               <img className="w-5" src={assets.verified_icon} alt="verified" />
//             </p>

//             <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
//               <p>
//                 {docInfo.degree || "N/A"} - {docInfo.speciality || "N/A"}
//               </p>
//               <button className="py-0.5 px-2 border text-xs rounded-full">
//                 {docInfo.experience || "N/A"}
//               </button>
//             </div>
//           </div>

//           <div className="mt-3">
//             <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
//               <p>About</p>
//               <img src={assets.info_icon} alt="info" className="w-4 h-4" />
//             </div>
//             <p className="text-sm text-gray-900 max-w-[700px] mt-1">
//               {docInfo.about || "No information available."}
//             </p>
//           </div>

//           <p className="mt-4 text-gray-500 font-medium">
//             Appointment fee:{" "}
//             <span className="text-black font-bold">
//               {currencySymbol}
//               {docInfo.fees ? `${docInfo.fees}` : "N/A"}
//             </span>
//           </p>
//         </div>
//       </div>

//       {/* ---------------------Booking slots------------------------- */}
//       <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
//         <p className="mb-2">Booking slots</p>
//         {docSlots.length > 0 ? (
//           docSlots.map((daySlots, dayIndex) => (
//             <div key={dayIndex} className="mb-2">
//               <p className="font-semibold">
//                 {daysOfWeek[daySlots[0].datetime.getDay()]}
//               </p>
//               <div className="flex gap-2 flex-wrap mt-1">
//                 {daySlots.map((slot, slotIndex) => {
//                   const isPast = slot.datetime <= now;
//                   const isSelected =
//                     selectedSlot &&
//                     selectedSlot.getTime() === slot.datetime.getTime();

//                   return (
//                     <button
//                       key={slotIndex}
//                       className={`py-1 px-3 border rounded-md text-sm ${
//                         isSelected
//                           ? "bg-blue-600 text-white border-blue-600"
//                           : isPast
//                           ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                           : "hover:bg-gray-100"
//                       }`}
//                       disabled={isPast}
//                       onClick={() => setSelectedSlot(slot.datetime)}
//                     >
//                       {slot.datetime.toLocaleTimeString([], {
//                         hour: "2-digit",
//                         minute: "2-digit",
//                       })}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           ))
//         ) : (
//           <p>No slots available.</p>
//         )}

//         {selectedSlot && (
//           <p className="mt-4 font-medium text-gray-900">
//             Selected Slot:{" "}
//             <span className="font-bold text-black">
//               {selectedSlot.toLocaleDateString()}{" "}
//               {selectedSlot.toLocaleTimeString([], {
//                 hour: "2-digit",
//                 minute: "2-digit",
//               })}
//             </span>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Appointment;
