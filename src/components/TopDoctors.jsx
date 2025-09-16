// src/components/TopDoctors.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className="py-16 px-6 md:px-12 lg:px-20">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-4">
        Top Doctors to Book
      </h1>
      <p className="text-center text-sm text-gray-600 max-w-xl mx-auto mb-12">
        Simply browse through our extensive list of trusted doctors.
      </p>

      {/* Doctors Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {doctors.slice(0, 10).map((item, index) => (
          <div
            // onClick={() => navigate(`/appointment/${item._id}`)}
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              scrollTo(0, 0);
            }}
            key={index}
            className="border-blue-200 rounded-xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.name}
              className="object-cover bg-blue-50 mb-2"
            />

            {/* Availability */}
            <div className="flex items-center justify-center gap-2 text-green-500 text-sm mb-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <p>Available</p>
            </div>

            {/* Doctor Info */}
            <p className="font-semibold text-gray-900">{item.name}</p>
            <p className="text-sm text-gray-600">{item.speciality}</p>
          </div>
        ))}
      </div>

      {/* More Button */}
      <div className="flex justify-center mt-12">
        <button
          onClick={() => {
            navigate("/doctors");
            scrollTo(0, 0);
          }}
          className="bg-blue-50 text-gray-700 font-medium px-12 py-3 rounded-full hover:bg-blue-100 transition"
        >
          More
        </button>
      </div>
    </div>
  );
};

export default TopDoctors;

// // src/components/TopDoctors.jsx
// import React from "react";
// import { doctors } from "../assets/assets"; // make sure doctors is exported as an array

// const TopDoctors = () => {
//   return (
//     <div className="py-12 px-6 md:px-12 lg:px-20">
//       <h1 className="text-3xl md:text-3xl font-bold text-gray-800 mb-4">
//         Top Doctors to Book
//       </h1>
//       <p className="sm:w-1/3 text-center text-sm text-gray-600 mb-10">
//         Simply browse through our extensive list of trusted doctors.
//       </p>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//         {doctors.slice(0, 10).map((item, index) => (
//           <div
//             key={index}
//             className="border border-blue-200 bg-white rounded-xl overflow-hidden cursor-pointer shadow hover:shadow-lg transition-all p-4 flex flex-col items-center"
//           >
//             <img src={item.image} alt={item.name} className="bg-blue-50" />
//             <div className="p-4">
//               <div className="text-center gap-2 text-sm flex items-center text-green-500">
//                 .<p className="w-2 h-2 bg-green-500 rounded-full"></p>
//                 <p>Available</p>
//               </div>
//             </div>
//             <div className="text-center">
//               <p className="font-medium text-lg text-gray-900">{item.name}</p>
//               <p className="text-sm text-gray-600">{item.speciality}</p>
//               {/* <p className="text-sm text-gray-400">{item.degree}</p>
//               <p className="text-sm text-gray-600 mt-2">Fees: {item.fees}</p> */}
//             </div>
//           </div>
//         ))}
//       </div>
//      <div className="flex justify-center mt-10">
//   <button className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full">
//     More
//   </button>
// </div>
//     </div>
//   );
// };

// export default TopDoctors;
