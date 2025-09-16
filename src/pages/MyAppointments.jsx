import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";

const MyAppointment = () => {
  const { doctors } = useContext(AppContext);

  // Simulate appointments using doctors data for now
  const [appointments, setAppointments] = useState(
    doctors.slice(0, 3).map((doc, index) => ({
      id: index + 1,
      doctor: doc,
      date: "10, September, 2025",
      time: "13:30 PM",
    }))
  );

  // Cancel appointment handler
  const handleCancel = (id) => {
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  };

  return (
    <div className="p-6">
      <p className="pb-3 mt-6 font-medium text-zinc-700  text-lg">
        My Appointments
      </p>

      <div className="mt-4 space-y-4">
        {appointments.length > 0 ? (
          appointments.map((appt) => (
            <div
              key={appt.id}
              className="flex flex-col sm:flex-row gap-4 p-4  shadow-sm hover:shadow-md transition"
            >
              {/* Doctor Image */}
              <div>
                <img
                  className="w-32 h-32 object-cover rounded-md bg-indigo-50"
                  src={appt.doctor.image}
                  alt={appt.doctor.name}
                />
              </div>

              {/* Appointment Info */}
              <div className="flex-1 text-sm text-zinc-600">
                <p className="text-neutral-800 font-semibold text-lg">
                  {appt.doctor.name}
                </p>
                <p className="text-gray-500">{appt.doctor.speciality}</p>

                <p className="text-zinc-700 font-medium mt-3">Address:</p>
                <p className="text-sm">{appt.doctor.address?.line1}</p>
                <p className="text-sm">{appt.doctor.address?.line2}</p>

                <p className="text-xs mt-3">
                  <span className="text-sm text-neutral-700 font-medium">
                    Date & Time:
                  </span>{" "}
                  {appt.date} | {appt.time}
                </p>
              </div>
              <div></div>
              {/* Action Buttons */}
              <div className="flex flex-col gap-2 justify-end">
                <button className="text-sm text-stone-600 bg-zinc-100 text-center sm:min-w-40 py-2 rounded hover:bg-blue-500 hover:text-white transition-all duration-300">
                  Pay Online
                </button>
                <button
                  onClick={() => handleCancel(appt.id)}
                  className="text-sm text-stone-600 bg-zinc-100 text-center sm:min-w-40 py-2 rounded hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  Cancel Appointment
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm mt-4">
            You don’t have any appointments booked yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default MyAppointment;

// import React, { useContext } from 'react'
// import AppContext from '../context/AppContext.jsx'

// const MyAppointment = () => {
//   const {doctors} = useContext(AppContext)
//   return (
//     <div>
//       <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
//         My appointments
//       </p>
//       <div>
//         {doctors.slice(0, 2).map((item, index) => (
//           <div
//             className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b"
//             key={index}
//           >
//             <div>
//               <img className="w32 bg-indigo-50" src={item.image} alt="" />
//             </div>
//             <div className="flex-1 text-sm text-zinc-600">
//               <p className="text-neutral-800 font-semibold">{item.name}</p>
//               <p>{item.speciality}</p>
//               <p className="text-zinc-700 font-medium mt-1">Address:</p>
//               <p className="text-sm">{item.address.line1}</p>
//               <p className="text-sm">{item.address.line1}</p>
//               <p className="text-xs mt-1">
//                 <span className="text-sm text-neutral-700 font-medium">
//                   Date & Time:
//                 </span>{" "}
//                 10, September, 2025 | 13:30 PM
//               </p>
//             </div>
//             <div></div>
//             <div className="flex flex-col gap-2 justify-end">
//               <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-blue-400 hover:text-white transition-all duration-300">
//                 Pay Online
//               </button>
//               <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border  hover:bg-red-600 hover:text-white transition-all duration-300">
//                 Cancel Appointment
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default MyAppointment
