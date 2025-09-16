import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-6 md:pt-10 text-gray-500 px-4">
        <p>
          CONTACT <span className="text-gray-700 font-semibold">US</span>
        </p>
      </div>

      <div className="my-10 flex flex-col justify-center md:flex-row gap-6 md:gap-10 mb-28 text-sm px-4">
        <img
          className="w-full md:max-w-[360px] rounded-xl"
          src={assets.contact_image}
          alt="Office"
        />

        <div className="flex flex-col justify-center items-center md:items-start gap-4 md:gap-6">
          <p className="font-semibold text-lg text-gray-600">OUR OFFICE</p>
          <p className="text-gray-500 text-center md:text-left">
            54709 Willms Station <br /> Suite 350, Washington, USA
          </p>
          <p className="text-gray-500 text-center md:text-left">
            tel: (415) 555-0132 <br /> Email: neopushdev@gmail.com
          </p>
          <p className="font-semibold text-lg text-gray-600">
            Careers at NEOPUSH
          </p>
          <p className="text-gray-500 text-center md:text-left">
            Learn more about our teams and job openings.
          </p>
          <button className="border border-black px-6 py-3 text-sm hover:bg-black hover:text-white transition-all duration-500 w-full md:w-auto">
            Explore jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;

// import React from 'react'
// import { assets } from '../assets/assets'

// const Contact = () => {
//   return (
//     <div>
//       <div className="text-center text-2xl pt-10 text-gray-500">
//         <p>
//           CONTACT <span className="text-gray-700 font-semibold">US</span>{" "}
//         </p>
//       </div>

//       <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm ">
//         <img
//           className="w-full md:max-w-[360px]"
//           src={assets.contact_image}
//           alt=""
//         />

//         <div className="flex flex-col justify-center items-start gap-6">
//           <p className="font-semibold text-lg text-gray-600">OUR OFFICE</p>
//           <p className="text-gray-500">
//             54709 Willms Station <br /> Suite 350, Washington, USA
//           </p>
//           <p className="text-gray-500">
//             tel: (415) 555-0132 <br /> Email: neopushdev@gmail.com
//           </p>
//           <p className="font-semibold text-lg text-gray-600">
//             Careers at NEOPUSH
//           </p>
//           <p className="text-gray-500">
//             Learn more about our teams and job openings.
//           </p>
//           <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore jobs</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Contact;
