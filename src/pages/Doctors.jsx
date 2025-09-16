// import React, { useContext, useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext.jsx";
// import RelatedDoctors from "../components/RelatedDoctors.jsx";

// const Doctors = () => {
//   const { speciality } = useParams();
//   const [filterDoc, setFilterDoc] = useState([]);
//   const navigate = useNavigate();

//   const { doctors } = useContext(AppContext);

//   const applyFilter = () => {
//     if (speciality) {
//       setFilterDoc(
//         doctors.filter(
//           (doc) =>
//             doc.speciality &&
//             speciality &&
//             doc.speciality.toLowerCase() === speciality.toLowerCase()
//         )
//       );
//     } else {
//       setFilterDoc(doctors);
//     }
//   };

//   useEffect(() => {
//     applyFilter();
//   }, [doctors, speciality]);

//   return (
//     <div>
//       <p className="text-gray-600">Browse through the doctors specialists.</p>

//       <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
//         {/* Sidebar Specialties */}
//         <div className="flex flex-col gap-4 text-sm text-gray-600">
//           <p
//             onClick={() =>
//               speciality === "General Physician"
//                 ? navigate("/doctors")
//                 : navigate(
//                     `/doctors/${encodeURIComponent("General Physician")}`
//                   )
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "General Physician"
//                 ? "bg-indigo-100 text-black"
//                 : ""
//             }`}
//           >
//             General Physician
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Gynecologist"
//                 ? navigate("/doctors")
//                 : navigate(`/doctors/${encodeURIComponent("Gynecologist")}`)
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Gynecologist" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Gynecologist
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Dermatologist"
//                 ? navigate("/doctors")
//                 : navigate(`/doctors/${encodeURIComponent("Dermatologist")}`)
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Dermatologist" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Dermatologist
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Pediatricians"
//                 ? navigate("/doctors")
//                 : navigate(`/doctors/${encodeURIComponent("Pediatricians")}`)
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Pediatricians" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Pediatricians
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Neurologist"
//                 ? navigate("/doctors")
//                 : navigate(`/doctors/${encodeURIComponent("Neurologist")}`)
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Neurologist" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Neurologist
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Gastroenterologist"
//                 ? navigate("/doctors")
//                 : navigate(
//                     `/doctors/${encodeURIComponent("Gastroenterologist")}`
//                   )
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Gastroenterologist"
//                 ? "bg-indigo-100 text-black"
//                 : ""
//             }`}
//           >
//             Gastroenterologist
//           </p>
//         </div>

//         {/* Doctors Grid (using shared component) */}
//         <RelatedDoctors doctors={filterDoc} />
//       </div>
//     </div>
//   );
// };

// export default Doctors;

import React, { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if (speciality) {
       setFilterDoc(
   doctors.filter(
     (doc) =>
       doc.speciality &&
       speciality &&
       doc.speciality.toLowerCase() === speciality.toLowerCase()
   )
 );
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div>
      <p className="text-gray-600">Browse through the doctors specialists.</p>
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <button className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-blue-400 text-white' : ''}`} onClick={()=>setShowFilter(prev => !prev)} >Filters</button>
        {/* Sidebar Specialties */}
        <div className={`flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <p
            onClick={() =>
              speciality === "General Physician"
                ? navigate("/doctors")
                : navigate(
                    `/doctors/${encodeURIComponent("General Physician")}`
                  )
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              speciality === "General Physician"
                ? "bg-indigo-100 text-black"
                : ""
            }`}
          >
            General Physician
          </p>
          <p
            onClick={() =>
              speciality === "Gynecologist"
                ? navigate("/doctors")
                : navigate(`/doctors/${encodeURIComponent("Gynecologist")}`)
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              speciality === "Gynecologist" ? "bg-indigo-100 text-black" : ""
            }`}
          >
            Gynecologist
          </p>
          <p
            onClick={() =>
              speciality === "Dermatologist"
                ? navigate("/doctors")
                : navigate(`/doctors/${encodeURIComponent("Dermatologist")}`)
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              speciality === "Dermatologist" ? "bg-indigo-100 text-black" : ""
            }`}
          >
            Dermatologist
          </p>
          <p
            onClick={() =>
              speciality === "Pediatricians"
                ? navigate("/doctors")
                : navigate(`/doctors/${encodeURIComponent("Pediatricians")}`)
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              speciality === "Pediatricians" ? "bg-indigo-100 text-black" : ""
            }`}
          >
            Pediatricians
          </p>
          <p
            onClick={() =>
              speciality === "Neurologist"
                ? navigate("/doctors")
                : navigate(`/doctors/${encodeURIComponent("Neurologist")}`)
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              speciality === "Neurologist" ? "bg-indigo-100 text-black" : ""
            }`}
          >
            Neurologist
          </p>
          <p
            onClick={() =>
              speciality === "Gastroenterologist"
                ? navigate("/doctors")
                : navigate(
                    `/doctors/${encodeURIComponent("Gastroenterologist")}`
                  )
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
              speciality === "Gastroenterologist"
                ? "bg-indigo-100 text-black"
                : ""
            }`}
          >
            Gastroenterologist
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filterDoc.map((item, index) => (
            <div
              onClick={() => navigate(`/appointment/${item._id}`)}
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
      </div>
    </div>
  );
};

export default Doctors;

// import React, { useContext, useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";

// const Doctors = () => {
//   const { speciality } = useParams();
//   // console.log(speciality)
//   const [filterDoc, setFilterDoc] = useState([]);
//   const navigate = useNavigate();

//   const { doctors } = useContext(AppContext);

//   const applyFilter = () => {
//     if (speciality) {
//       setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
//     } else {
//       setFilterDoc(doctors);
//     }
//   };

//   useEffect(() => {
//     applyFilter();
//   }, [doctors, speciality]);

//   return (
//     <div>
//       <p className="text-gray-600">Browse throuh the doctors speciallist.</p>
//       <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
//         <div className="flex flex-col gap-4 text-sm text-gray-600">
//           <p
//             onClick={() =>
//               speciality === "General Physician"
//                 ? navigate("/doctors")
//                 : navigate(`/doctors/${encodeURIComponent("General Physician")}`)
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "General Physician"
//                 ? "bg-indigo-100 text-black"
//                 : ""
//             }`}
//           >
//             General Physician
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Gynecologist"
//                 ? navigate("/doctors")
//                 : navigate("/doctors/Gynecologist")
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Gynecologist" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Gynecologist
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Dermatologist"
//                 ? navigate("/doctors")
//                 : navigate("/doctors/Dermatologist")
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Dermatologist" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Dermatologist
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Pediatricians"
//                 ? navigate("/doctors")
//                 : navigate("/doctors/Pediatricians")
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Pediatricians" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Pediatricians
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Neurologist"
//                 ? navigate("/doctors")
//                 : navigate("/doctors/Neurologist")
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Neurologist" ? "bg-indigo-100 text-black" : ""
//             }`}
//           >
//             Neurologist
//           </p>
//           <p
//             onClick={() =>
//               speciality === "Gastroenterologist"
//                 ? navigate("/doctors")
//                 : navigate("/doctors/Gastroenterologist")
//             }
//             className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
//               speciality === "Gastroenterologist"
//                 ? "bg-indigo-100 text-black"
//                 : ""
//             }`}
//           >
//             Gastroenterologist
//           </p>
//         </div>
//         {/* <div className='w-full grid grid-cols-auto gap-4 gap-y-6'> */}
//         <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {filterDoc.map((item, index) => (
//             <div
//               onClick={() => navigate(`/appointment/${item._id}`)}
//               key={index}
//               className="border-blue-200 rounded-xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center"
//             >
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="object-cover bg-blue-50 mb-2"
//               />

//               {/* Availability */}
//               <div className="flex items-center justify-center gap-2 text-green-500 text-sm mb-2">
//                 <span className="w-2 h-2 bg-green-500 rounded-full"></span>
//                 <p>Available</p>
//               </div>

//               {/* Doctor Info */}
//               <p className="font-semibold text-gray-900">{item.name}</p>
//               <p className="text-sm text-gray-600">{item.speciality}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Doctors;
