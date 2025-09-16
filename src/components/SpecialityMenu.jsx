import React from 'react'
import { Link } from "react-router-dom";
import { specialityData } from '../assets/assets'

const SpecialityMenu = () => {
  return (
    <div
      id="speciality"
      className="text-gray-800 mb-4 py-12 px-6 md:px-12 lg:px-20 text-center"
    >
      <h1 className="text-3xl font-medium ">Find by Speciality</h1>
      <p className="text-gray-600 mb-10">
        Simply browse through our extensive list of trusted doctors
        <br className="hidden sm:block" />
        and schedule your appointment hassle-free.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {" "}
        {specialityData.map((item, index) => (
          <Link
            onClick={() => scrollTo(0, 0)}
            key={index}
            to={`/doctors/${item.speciality
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
            className="flex flex-col items-center justify-center p-2 bg-white rounded-xl shadow hover:shadow-lg transition-all cursor-pointer hover:scale-105"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-contain mb-4"
            />
            <p className="text-gray-700 font-medium text-center">
              {item.speciality}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SpecialityMenu;

// import React from "react";
// import { Link } from "react-router-dom";
// import specialityData from "../data/specialityData.js";

// const SpecialityMenu = () => {
//   return (
//     <div id="speciality" className="py-12 px-6 md:px-12 lg:px-20 text-center">
//       <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
//         Find by Speciality
//       </h1>
//       <p className="text-gray-600 mb-10">
//         Simply browse through our extensive list of trusted doctors
//         <br className="hidden sm:block" />
//         and schedule your appointment hassle-free.
//       </p>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
//         {specialityData.map((item) => (
//           <Link
//             onClick={() => scrollTo(0, 0)}
//             key={item.id}
//             to={`/doctors/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
//             className="flex flex-col items-center justify-center p-2 bg-white rounded-xl shadow hover:shadow-lg transition-all cursor-pointer hover:scale-105"
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               className="w-20 h-20 object-contain mb-4"
//             />
//             <p className="text-gray-700 font-medium text-center">{item.name}</p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SpecialityMenu;

// import React from "react";
// import { Link } from "react-router-dom";
// import specialityData from "../data/specialityData.js"; // <-- import the array, not a component

// const SpecialityMenu = () => {
//   return (
//     <div id="speciality" className="py-12 px-6 md:px-12 lg:px-20 text-center">
//       <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
//         Find by Speciality
//       </h1>
//       <p className="text-gray-600 mb-10">
//         Simply browse through our extensive list of trusted doctors
//         <br className="hidden sm:block" />
//         and schedule your appointment hassle-free.
//       </p>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
//         {specialityData.map((item, index) => (
//           <Link
//             onClick={()=>scrollTo(0,0)}
//             key={index}
//             to={`/doctors/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
//             className="flex flex-col items-center justify-center p-2 bg-white rounded-xl shadow hover:shadow-lg transition-all cursor-pointer hover:scale-105"
//           >
//             <img
//               src={item.image}
//               alt={item.speciality}
//               className="w-20 h-20 object-contain mb-4"
//             />
//             <p className="text-gray-700 font-medium text-center">{item.speciality}</p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SpecialityMenu;

// import React from "react";
// import { Link } from "react-router-dom";
// import specialityData from "../components/assets.jsx"; // assuming this exports an array

// const SpecialityMenu = () => {
//   return (
//     <div id="speciality" className="py-12 px-6 md:px-12 lg:px-20 text-center">
//       <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
//         Find by Speciality
//       </h1>
//       <p className="text-gray-600 mb-10">
//         Simply browse through our extensive list of trusted doctors
//         <br className="hidden sm:block" />
//         and schedule your appointment hassle-free.
//       </p>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
//         {specialityData.map((item, index) => (
//           <Link
//             key={index}
//             to={`/doctors/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
//             className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all cursor-pointer hover:scale-105"
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               className="w-20 h-20 object-contain mb-4"
//             />
//             <p className="text-gray-700 font-medium text-center">{item.name}</p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SpecialityMenu;

// import React from 'react'
// import specialityData from '../components/assets.jsx'

// const SpecialityMenu = () => {
//   return (
//     <div id="speciality">
//       <h1>Find by Speciality</h1>
//       <p>
//         Simply browse through our extensive list of trusted doctors{" "}
//         <br className="hidden sm:block" />
//         schedule your appointment hassle-free.
//       </p>
//       <div>
//        { <specialityData.map((item, index)=> (
//         <Link to={`/doctors/${ListItem.speciality}`}>
//           <img src={ListItem.image} alt="" />
//         </Link>
//           ))} />
//       </div>
//     </div>
//   );
// }

// export default SpecialityMenu
