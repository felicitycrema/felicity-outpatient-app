import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const [relDocs, setRelDocs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDocs(doctorsData);
    }
  }, [doctors, speciality, docId]);

  if (relDocs.length === 0) return null;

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
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
        {relDocs.slice(0, 5).map((item) => (
          <div
            onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0,0)}}
            key={item._id}
            className="border-blue-200 rounded-xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.name}
              className="object-cover bg-blue-50 mb-2 w-full h-40 rounded-t-xl"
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
  );
};

export default RelatedDoctors;

{
  /* import React from "react"; */
}
{
  /* import { useNavigate } from "react-router-dom"; */
}
{
  /* import { assets } from "../assets/assets"; */
}

{
  /* const RelatedDoctors = ({ title, doctors }) => { */
}
{
  /* //   const navigate = useNavigate(); */
}

{
  /* //   if (!doctors || doctors.length === 0) return null; */
}

{
  /* //   return ( */
}
{
  /* //     <div className="mt-10"> */
}
{
  /* //       {title && ( */
}
{
  /* //         <h2 className="text-xl font-semibold text-gray-900 mb-4">{title}</h2> */
}
{
  /* //       )} */
}

{
  /* //       <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"> */
}
{
  /* //         {doctors.map((item, index) => ( */
}
{
  /* //           <div */
}
{
  /* //             key={index} */
}
{
  /* //             onClick={() => navigate(`/appointment/${item._id}`)} */
}
{
  /* //             className="border-blue-200 rounded-xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center cursor-pointer" */
}
{
  /* //           > */
}
{
  /* //             <img */
}
{
  /* //               src={item.image || assets.profile_pic}
//               alt={item.name}
//               className="object-cover bg-blue-50 mb-2"
//             />

//             {/* Availability */
}
{
  /* //             <div className="flex items-center justify-center gap-2 text-green-500 text-sm mb-2"> */
}
{
  /* //               <span className="w-2 h-2 bg-green-500 rounded-full"></span> */
}
{
  /* //               <p>Available</p> */
}
{
  /* //             </div> */
}

{
  /* //             Doctor Info */
}
{
  /* //             <p className="font-semibold text-gray-900">{item.name}</p> */
}
{
  /* //             <p className="text-sm text-gray-600">{item.speciality}</p> */
}
{
  /* //           </div> */
}
{
  /* //         ))} */
}
{
  /* //       </div> */
}
{
  /* //     </div> */
}
{
  /* //   ); */
}
{
  /* // }; */
}

{
  /* export default RelatedDoctors; */
}
