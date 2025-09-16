// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { assets } from "../assets/assets";
// import supehost from "../assets/supehost.jpg";
// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

// const Navbar = () => {
//   const navigate = useNavigate();

//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [showMobileMenu, setShowMobileMenu] = useState(false);
//   const [token, setToken] = useState(true); // false = not logged in

//   return (
//     <nav className="flex items-center justify-between py-4 mb-5 shadow-md bg-white">
//       {/* Logo */}
//       <div className="cursor-pointer">
//         <img
//           onClick={() => navigate("/")}
//           src={assets.logo}
//           alt="Logo"
//           className="rounded-full w-16 h-16"
//         />
//       </div>

//       {/* Desktop Navigation */}
//       <ul className="hidden md:flex items-start gap-6 font-medium text-gray-700">
//         {[
//           { path: "/", label: "HOME" },
//           { path: "/doctors", label: "All Doctors" },
//           { path: "/about", label: "ABOUT" },
//           { path: "/contact", label: "CONTACT" }, // fixed route name
//         ].map(({ path, label }) => (
//           <li key={path} className="flex flex-col items-center group">
//             <NavLink
//               to={path}
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-green-500 font-semibold"
//                   : "hover:text-green-500"
//               }
//             >
//               {label}
//             </NavLink>
//             {/* underline */}
//             <NavLink to={path}>
//               {({ isActive }) => (
//                 <hr
//                   className={`border-none h-1 w-3/5 mt-1 rounded transition-all duration-300
//                     ${
//                       isActive
//                         ? "bg-blue-500"
//                         : "bg-blue-500 opacity-0 group-hover:opacity-100"
//                     }
//                   `}
//                 />
//               )}
//             </NavLink>
//           </li>
//         ))}
//       </ul>

//       {/* Right side */}
//       <div className="flex items-center gap-4 w-32">
//         {!token ? (
//           // Not logged in
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-blue-300 transition-colors"
//           >
//             Create Account
//           </button>
//         ) : (
//           // Logged in
//           <div
//             onClick={() => setShowProfileMenu(!showProfileMenu)}
//             className="flex items-center gap-2 cursor-pointer relative"
//           >
//             <img
//               className="rounded-full w-12 h-12"
//               src={supehost}
//               alt="superhost"
//             />
//             <ArrowDropDownIcon className="w-6 h-6 text-gray-600" />

//             {showProfileMenu && (
//               <div className="min-w-48 absolute top-16 right-0 bg-stone-100 shadow-lg rounded-lg p-4 text-gray-700 text-base font-medium z-20">
//                 <p
//                   onClick={() => navigate("my-profile")}
//                   className="hover:text-black cursor-pointer"
//                 >
//                   My Profile
//                 </p>
//                 <p
//                   onClick={() => navigate("my-appointments")}
//                   className="hover:text-black cursor-pointer"
//                 >
//                   My Appointment
//                 </p>
//                 <p
//                   className="hover:text-red-500 cursor-pointer"
//                   onClick={() => setToken(false)}
//                 >
//                   Logout
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Mobile Hamburger */}
//         <img
//           onClick={() => setShowMobileMenu(true)}
//           className="w-6 md:hidden cursor-pointer"
//           src={assets.menu_icon}
//           alt="menu"
//         />
//       </div>

//       {/* ..........Mobile Menu---------------- */}
//       <div
//         className={`${
//           showMobileMenu ? "fixed w-full h-full" : "h-0 w-0"
//         } md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}
//       >
//         <div className="flex items-center justify-between px-5 py-6 border-b">
//           <img className="w-36" src={assets.logo} alt="logo" />
//           <img
//             className="w-7 cursor-pointer"
//             onClick={() => setShowMobileMenu(false)}
//             src={assets.cross_icon}
//             alt="close"
//           />
//         </div>
//         <ul className="flex flex-col items-center justify-center gap-6 mt-12 text-lg font-medium">
//           <NavLink to="/" onClick={() => setShowMobileMenu(false)}>
//             HOME
//           </NavLink>
//           <NavLink to="/doctors" onClick={() => setShowMobileMenu(false)}>
//             ALL DOCTORS
//           </NavLink>
//           <NavLink to="/about" onClick={() => setShowMobileMenu(false)}>
//             ABOUT
//           </NavLink>
//           <NavLink to="/contact" onClick={() => setShowMobileMenu(false)}>
//             CONTACT
//           </NavLink>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import supehost from "../assets/supehost.jpg";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true); // false = not logged in

  return (
    <nav className="flex items-center justify-between test-sm py-4 mb-5 border-b-gray-300 shadow-md bg-white">
      {/* Logo */}
      <div className="cursor-pointer">
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          alt="Logo"
          className="rounded-full w-40 h-32"
        />
      </div>

      {/* Navigation Links */}
      <ul className="hidden md:flex items-start gap-6 font-medium text-gray-700">
        {[
          { path: "/", label: "HOME" },
          { path: "/doctors", label: "All Doctors" },
          { path: "/about", label: "ABOUT" },
          { path: "/contacts", label: "CONTACTS" },
        ].map(({ path, label }) => (
          <li key={path} className="flex flex-col items-center group">
            <NavLink
              to={path}
              className={({ isActive }) =>
                isActive
                  ? "text-green-500 font-semibold"
                  : "hover:text-green-500"
              }
            >
              {label}
            </NavLink>
            {/* underline on active OR hover */}
            <NavLink to={path}>
              {({ isActive }) => (
                <hr
                  className={`border-none h-1 w-3/5 mt-1 rounded transition-all duration-300
                    ${
                      isActive
                        ? "bg-blue-500"
                        : "bg-blue-500 opacity-0 group-hover:opacity-100"
                    }
                  `}
                />
              )}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Right side */}
      <div className="flex items-center gap-4 w-32">
        {!token ? (
          // Not logged in
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-blue-300 transition-colors"
          >
            Create Account
          </button>
        ) : (
          // Logged in
          <div
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-2 cursor-pointer relative"
          >
            <img
              className="rounded-full w-16 h-16"
              src={supehost}
              alt="superhost"
            />
            <ArrowDropDownIcon className="w-6 h-6 text-gray-600" />

            {showMenu && (
              <div className="min-w-48 absolute top-20 right-0 bg-stone-100 shadow-lg rounded-lg p-4 text-gray-700 text-base font-medium z-20">
                <p
                  onClick={() => navigate("my-profile")}
                  className="hover:text-black cursor-pointer"
                >
                  My Profile
                </p>
                <p
                  onClick={() => navigate("my-appointments")}
                  className="hover:text-black cursor-pointer"
                >
                  My Appointment
                </p>
                <p
                  className="hover:text-red-500 cursor-pointer"
                  onClick={() => setToken(false)}
                >
                  Logout
                </p>
              </div>
            )}
          </div>
        )}
        <img
          onClick={() => setShowMenu(true)}
          className="w-6 md:hidden"
          src={assets.menu_icon}
          alt=""
        />
        {/* ..........Mobile Menu---------------- */}
        <div
          className={`${
            showMenu ? "fixed w-full" : "h-0 w-0"
          } md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <img className="w-36" src={assets.logo} alt="" />
            <img
              className="w-36"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
              alt=""
            />
          </div>
        {/* <div
          className={`fixed top-0 right-0 bottom-0 z-20 bg-white transition-transform duration-300 md:hidden ${
            showMenu ? "translate-x-0 w-full" : "translate-x-full w-full"
          }`}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <img className="w-28" src={assets.logo} alt="Logo" />
            <img
              className="w-7 cursor-pointer"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
              alt="Close"
            />
          </div> */}

          <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
            {/* <ul className="flex flex-col items-center justify-center gap-6 mt-12 text-lg font-medium"> */}
            <NavLink onClick={() => setShowMenu(false)} to="/">
              <p className="px-4 py-2 rounded inline-block"> HOME</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/doctors">
              <p className="px-4 py-2 rounded inline-block">ALL DOCTORS</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/about">
              <p className="px-4 py-2 rounded inline-block">ABOUT</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/contact">
              <p className="px-4 py-2 rounded inline-block">CONTACT</p>
            </NavLink>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import logo from "../assets/image.jpg";
// import supehost from "../assets/supehost.jpg";
// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const [token, setToken] = useState(true); // false = not logged in

//   return (
//     <nav className="flex items-center justify-between py-4 shadow-md bg-white">
//       {/* Logo */}
//       <div className="cursor-pointer" onClick={() => navigate("/")}>
//         <img src={logo} alt="Logo" className="rounded-full w-16 h-16" />
//       </div>

//       {/* Navigation Links */}
//       <ul className="hidden md:flex items-start gap-6 font-medium text-gray-700">
//         {[
//           { path: "/", label: "HOME" },
//           { path: "/doctors", label: "All Doctors" },
//           { path: "/about", label: "ABOUT" },
//           { path: "/contacts", label: "CONTACTS" },
//         ].map(({ path, label }) => (
//           <li key={path} className="flex flex-col items-center">
//             <NavLink
//               to={path}
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-green-500 font-semibold"
//                   : "hover:text-green-500"
//               }
//             >
//               {label}
//             </NavLink>
//             {/* underline only when active */}
//             <NavLink to={path}>
//               {({ isActive }) =>
//                 isActive && (
//                   <hr className="border-none h-1 bg-blue-500 w-3/5 mt-1 rounded" />
//                 )
//               }
//             </NavLink>
//           </li>
//         ))}
//       </ul>

//       {/* Right side */}
//       <div className="flex items-center gap-4 w-32">
//         {!token ? (
//           // Not logged in
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-blue-300 transition-colors"
//           >
//             Create Account
//           </button>
//         ) : (
//           // Logged in
//           <div
//             onClick={() => setShowMenu(!showMenu)}
//             className="flex items-center gap-2 cursor-pointer relative"
//           >
//             <img
//               className="rounded-full w-16 h-16"
//               src={supehost}
//               alt="superhost"
//             />
//             <ArrowDropDownIcon className="w-6 h-6 text-gray-600" />

//             {showMenu && (
//               <div className="min-w-48 absolute top-20 right-0 bg-stone-100 shadow-lg rounded-lg p-4 text-gray-700 text-base font-medium z-20">
//                 <p
//                   onClick={() => navigate("my-profile")}
//                   className="hover:text-black cursor-pointer"
//                 >
//                   My Profile
//                 </p>
//                 <p
//                   onClick={() => navigate("my-appointments")}
//                   className="hover:text-black cursor-pointer"
//                 >
//                   My Appointment
//                 </p>
//                 <p
//                   className="hover:text-red-500 cursor-pointer"
//                   onClick={() => setToken(false)}
//                 >
//                   Logout
//                 </p>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import logo from "../assets/image.jpg";
// import supehost from "../assets/supehost.jpg";
// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const [token, setToken] = useState(true); // false = not logged in

//   return (
//     <nav className="flex items-center justify-between py-4 shadow-md bg-white">
//       {/* Logo */}
//       <div className="cursor-pointer" onClick={() => navigate("/")}>
//         <img
//           onClick={() => navigate("/")}
//           src={logo}
//           alt="Logo"
//           className="rounded-full w-16 h-16"
//         />
//       </div>

//       {/* Navigation Links */}
//       <ul className="hidden md:flex items-start gap-6 font-medium text-gray-700">
//         <li>
//           <NavLink
//             to="/" className=
//             {({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//             > HOME
//           </NavLink>
//         </li>
//         <hr className="border-none outline-none h-05 bg-blue-500 w-3/5 m-auto hidden" />

//         <li>
//           <NavLink
//             to="/doctors"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             All Doctors
//           </NavLink>
//         </li>
//         <li>
//           <NavLink
//             to="/about"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             ABOUT
//           </NavLink>
//         </li>
//         <li>
//           <NavLink
//             to="/contacts"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             CONTACTS
//           </NavLink>
//         </li>
//       </ul>

//       {/* Right side */}
//       <div className="flex items-center gap-4 w-32">
//         {!token ? (
//           // Not logged in
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-blue-300 transition-colors"
//           >
//             Create Account
//           </button>
//         ) : (
//           // Logged in
//           <div
//             onClick={() => setShowMenu(!showMenu)}
//             className="flex items-center gap-2 cursor-pointer relative"
//           >
//             <img
//               className="rounded-full w-16 h-16"
//               src={supehost}
//               alt="superhost"
//             />
//             <ArrowDropDownIcon className="w-6 h-6 text-gray-600" />

//             {showMenu && (
//               <div className=" min-w-48 absolute top-20 right-0 bg-stone-100 shadow-lg rounded-lg p-4 text-gray-700 text-base font-medium z-20">
//                 <p
//                   onClick={() => navigate("my-profile")}
//                   className="hover:text-black cursor-pointer"
//                 >
//                   My Profile
//                 </p>
//                 <p
//                   onClick={() => navigate("my-appointments")}
//                   className="hover:text-black cursor-pointer"
//                 >
//                   My Appointment
//                 </p>
//                 <p
//                   className="hover:text-red-500 cursor-pointer"
//                   onClick={() => setToken(false)}
//                 >
//                   Logout
//                 </p>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import logo from "../assets/image.jpg";
// import supehost from "../assets/supehost.jpg";
// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const [token, setToken] = useState(true); // false means not logged in

//   return (
//     <nav className="flex items-center justify-between p-4 shadow-md bg-white">
//       {/* Logo */}
//       <div className="cursor-pointer" onClick={() => navigate("/")}>
//         <img src={logo} alt="Logo" className="rounded-full w-16 h-16" />
//       </div>

//       {/* Navigation Links */}
//       <ul className="hidden md:flex items-center gap-6 font-medium text-gray-700">
//         <li>
//           <NavLink
//             to="/"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             HOME
//           </NavLink>
//         </li>
//         <li>
//           <NavLink
//             to="/doctors"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             All Doctors
//           </NavLink>
//         </li>
//         <li>
//           <NavLink
//             to="/about"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             ABOUT
//           </NavLink>
//         </li>
//         <li>
//           <NavLink
//             to="/contacts"
//             className={({ isActive }) =>
//               isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
//             }
//           >
//             CONTACTS
//           </NavLink>
//         </li>
//       </ul>

//       {/* Right side: Login/Create Account */}
//       <div className="flex items-center gap-4">
//         {token ? (
//           // Not logged in: Create Account button
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-green-500 text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-green-600 transition-colors"
//           >
//             Create Account
//           </button>
//         ) : (
//           // Logged in user menu
//           <div className="flex items-center gap-2 cursor-pointer group relative">
//             <img
//               className="rounded-full w-16 h-16"
//               src={supehost}
//               alt="superhost"
//             />
//             <ArrowDropDownIcon className="w-24 h-12 text-gray-600" />
//             <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:black">
//               <div>
//                 <p>My Profile</p>
//                 <p>My Appointment</p>
//                 <p>Logout</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import logo from "../assets/image.jpg";
// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [showMenu, setShowmenu] = useState(false);
//   const [token, setToken] = useState(true);
//   return (
//     <div className="flex items-center justify-between p-4 shadow-md">
//       {/* Logo with white background */}
//       <div className="bg-white p-2 rounded-full">
//         <img
//           src={logo}
//           alt="Logo"
//           className="w-44 cursor-pointer h-12  rounded-full"
//         />
//       </div>

//       {/* Navigation Links */}
//       <ul className="hidden md:flex items-start gap-5 font-medium">
//         <li className="py-1">
//           <NavLink to="/" className="hover:text-green-500">
//             HOME
//           </NavLink>
//           <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
//         </li>
//         <li className="py-1">
//           <NavLink to="/doctors" className="hover:text-green-500">
//             All Doctors
//           </NavLink>
//           <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
//         </li>
//         <li className="py-1">
//           <NavLink to="/about" className="hover:text-green-500">
//             ABOUT
//           </NavLink>
//           <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
//         </li>
//         <li className="py-1">
//           <NavLink to="/contacts" className="hover:text-green-500">
//             CONTACTS
//           </NavLink>
//           <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
//         </li>
//       </ul>

//       {/* Button */}
//       <div className="flex items-center gap-4">
//         {token ? (
//           <div>
//             <img className="w-44 cursor-pointer h-12 " src={logo} alt="" />
//             <img src={<dropdownIcon />} alt="" />
//           </div>
//         ) : (
//           <button
//             onClick={() => navigate("/login")} // <-- correct usage
//             className="gap-4 items-center flex bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
//           >
//             Create Account
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import React from "react";
// // import { assets } from "../assets/image.jpg";
// import logo from "../assets/image.jpg";

// import { NavLink } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <div>
//       <img src={logo} alt="" />
//       <ul>
//         <NavLink>
//           <li>HOME</li>
//           <hr />
//         </NavLink>
//         <NavLink>
//           <li>All Doctors</li>
//           <hr />
//         </NavLink>
//         <NavLink>
//           <li>ABOUT</li>
//           <hr />
//         </NavLink>
//         <NavLink>
//           <li>CONTACTS</li>
//           <hr />
//         </NavLink>
//       </ul>
//       <div>
//         <button>Create Account</button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;
