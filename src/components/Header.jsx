import React from "react";
import group_profiles from "../assets/group_profiles.png";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import header_img from "../assets/header_img.png";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-blue-300 rounded-lg px-6 md:px-10 lg:px-20">
      {/* ------Left Side--------- */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight">
          Book Appointment <br /> With Trusted Doctors
        </p>
        <div className="flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light">
          <img className="w-28" src={group_profiles} alt="" />
          <p className="text-white">
            Simply browse through our extensive list of trusted doctors <br className="hidden sm:block" />
            schedule your appointment hassle-free.
          </p>
        </div>
        <a href="#speciality" className="flex items-center gap-2 bg-white py-3 px-8 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300">
          Book appointment
          <ArrowRightAltIcon className="w-3"/>
        </a>
      </div>

      {/* ------Right Side--------- */}
      <div className="md:w-1/2 relative">
        <img
          className="w-full md:absolute bottom-0 h-auto rounded-lg"
          src={header_img}
          alt=""
        />
      </div>
    </div>
  );
};

export default Header;

// import React from "react";
// import group_profiles from "../assets/group_profiles.jpg";
// import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
// import header_image from "../assets/header_image.jpg";

// const Header = () => {
//   return (
//     <div className="flex flex-col md:flex-row flex-wrap bg-blue-300 rounded-lg px-6 md:px-10 lg:px-20">
//       {/* ------Left Side--------- */}
//       <div className="md:w1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]">
//         <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight ">
//           Book Appointment <br /> With Trusted Doctors
//         </p>
//         <div>
//           <img className="w-32 h-24" src={group_profiles} alt="" />
//           <p>
//             Simply browse through our extensive list of trusted doctors <br />
//             schedule your appointment hassle-free.
//           </p>
//         </div>
//         <a href="" className="flex flex-col">
//           Book appointment
//           <ArrowRightAltIcon />
//         </a>
//       </div>

//       {/* ------Right Side--------- */}
//       <div className="md:w-1/2 relative">
//         <img className="w-full md:absolute bottom-0 h-auto rounded-lg" src={header_image} alt="" />
//       </div>
//     </div>
//   );
// };

// export default Header;
