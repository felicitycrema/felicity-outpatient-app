import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 py-16">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          ABOUT <span className="text-indigo-600">US</span>
        </h2>
        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
          Learn more about who we are, our mission, and how we’re making
          healthcare more accessible for everyone.
        </p>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Image */}
        <div className="flex-shrink-0 w-full md:max-w-sm">
          <img
            src={assets.about_image}
            alt="About Prescripto"
            className="w-full h-auto rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6 md:w-2/3 text-gray-600 leading-relaxed">
          <p>
            Welcome to{" "}
            <span className="font-semibold text-indigo-600">Prescripto</span>,
            your trusted partner in managing healthcare needs conveniently and
            efficiently. We understand the challenges individuals face when it
            comes to scheduling appointments and keeping track of medical
            records.
          </p>

          <p>
            Prescripto is committed to{" "}
            <span className="font-medium">
              excellence in healthcare technology
            </span>
            . We continuously enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior care
            management. Whether you’re booking your first appointment or
            managing ongoing care, Prescripto is here to support you every step
            of the way.
          </p>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Our Vision
            </h3>
            <p>
              Our vision at Prescripto is to create a seamless healthcare
              journey for every user. We aim to bridge the gap between patients
              and healthcare providers, making it easier to access care when you
              need it most.
            </p>
          </div>
        </div>
      </div>

      <div className="text-xl my-4">
        <p>
          WHY <span className="text-gray-700 font-semibold"></span>CHOOSE US
        </p>
      </div>
      <div className="flex flex-col md:flex-row mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] bg-indigo-50 hover:bg-indigo-400  hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Efficiency:</b>
          <p>
            Streamlined appointment scheduling that fits into your busy
            lifestyle.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] bg-indigo-50 hover:bg-indigo-400  hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Convenience:</b>
          <p>
            Access to a network of trusted healthcare professionals in your
            area.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] bg-indigo-50 hover:bg-indigo-400  hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Personalization:</b>
          <p>
            Tailored recommendations and reminders to help you stay on top of
            your health.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center bg-indigo-50 rounded-2xl py-12 px-6 shadow-inner">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Ready to Take Control of Your Health?
        </h3>
        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          Book an appointment today and connect with trusted doctors who are
          ready to help you on your healthcare journey.
        </p>
        <button
          onClick={() => navigate("/doctors")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium shadow hover:bg-indigo-700 transition"
        >
          Book Your Appointment
        </button>
      </div>
    </section>
  );
};

export default About;

// import React from 'react'
// import { assets } from '../assets/assets'

// const About = () => {
//   return (
//     <div>

//       <div className='text-center text-2xl pt-10 text-gray-500'>
//         <p>
//           ABOUT <span className='text-gray-700 font-medium'>US</span>
//         </p>
//       </div>

//       <div className='my-10 flex flex-col md:flex-row gap-12'>
//         <img className='w-full md:max-w-[360]' src={assets.about_image} alt="" />
//         <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
//           <p>
//             Welcome to prescripto, your trusted partner in managing your healthcare needs conviniently and efficiently.At Prescripto, we understand the challenges individuals face when it comes to scheduling and managing their health records.
//           </p>
//           <p>
//             Prescripto is committed to esxcellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.
//           </p>
//           <b className='text-gray-800'>Our Vision</b>
//           <p>
//             Our vision at Prescripto is to create a seamless healthcare experience for every less healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the healthcare you need, when you neeed it.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default About
