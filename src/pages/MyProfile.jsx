import React, { useState } from "react";
import { assets } from "../assets/assets";

const MyProfile = () => {
  const [userData, setUserData] = useState({
    name: "Edward Vincent",
    image: assets.profile_pic,
    email: "richardjameswap@gmail.com",
    phone: "+1 123 456 7890",
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Church Road, London",
    },
    gender: "Male",
    dob: "2000-01-20",
  });

  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className="p-6 max-w-lg mx-auto flex flex-col gap-2 text-smm bg-white rounded-lg shadow">
      {/* Profile Image */}
      {/* <div className="flex items-center gap-4 mb-6"> */}
      <img
        className="w-26 rounded"
        src={userData.image}
        alt="profile"
        // className="w-20 h-20 rounded-full object-cover border"
      />
      {isEdit ? (
        <input
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
          className="bg-gray-50 text-3xl font-medium max-w-60 mt-4"
        />
      ) : (
        <p className="text-3xl text-neutral-800 font-medium mt-4">
          {userData.name}
        </p>
      )}
      {/* </div> */}

      <hr className="bg-zinc-400 h-[1px] border-none" />

      {/* Contact Info */}
      <div>
        <p className="text-neutral-500 underline mt-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-netral-700">
          <p className="font-medium">Email id:</p>
          <p className="text-blue-500">{userData.email}</p>
          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              type="text"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="bg-gray-100 max-w-52"
            />
          ) : (
            <p className="text-blue-400">{userData.phone}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <p>
              <input
                type="text"
                value={userData.address.line1}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                className="bg-gray-50"
              />
              <input
                type="text"
                value={userData.address.line2}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                className="bg-gray-50"
              />
            </p>
          ) : (
            <p className="bg-gray-50">
              {userData.address.line1}
              <br />
              {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      <hr className="bg-zinc-400 h-[1px] border-none" />

      {/* Basic Info */}
      <div>
        <p className="text-neutral-500 underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-netral-700">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="max-w-20 bg-gray-100"
              value={userData.gender}
              onChange={(e) =>
                setUserData((prev) => ({
                  ...prev,
                  gender: e.target.value,
                }))
              }
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className="bg-gray-400">{userData.gender}</p>
          )}

          <p>Birthday:</p>
          {isEdit ? (
            <input
              type="date"
              value={userData.dob}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
              className="max-w-18 bg-gray-100"
            />
          ) : (
            <p className="text-gray-400">{userData.dob}</p>
          )}
        </div>
      </div>

      <div className="mt-10">
        {isEdit ? (
          <button
            className="border border-blue-400 px-8 py-2 rounded-full  hover:border-blue-400  hover:text-blue-400 transition-all"
            onClick={() => setIsEdit(false)}
          >
            Save information
          </button>
        ) : (
          <button
            className="border border-blue-400 px-8 py-2 rounded-full hover:border-blue-400  hover:text-blue-400 transition-all"
            onClick={() => setIsEdit(true)}
          >
            Edit
          </button>
        )}
      </div>

      {/* Edit / Save Button */}
      {/* <div className="mt-6">
        <button
          onClick={() => setIsEdit(!isEdit)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          {isEdit ? "Save" : "Edit Profile"}
        </button>
      </div> */}
    </div>
  );
};

export default MyProfile;

// import React, { useState } from "react";
// import { assets } from "../assets/assets"

// const MyProfile = () => {

//   const [userData, setUserData] = useState({
//     name: "Edward Vincent",
//     image: assets.profile_pic,
//     email: "richardjameswap@gmail.com",
//     phone: "+1 123 456 7890",
//     address: {
//       line1: "57th Cross, Richmond",
//       line2:"Circle, Church Road, London"
//     },
//     gender: "Male",
//     dob: "2000-01-20"
//   })

//   const [isEdit,setIsEdit] = useState(false)
//   return (
//     <div>
//       <img src={userData.image} alt="" />
//       {isEdit ? (
//         <input
//           type="text"
//           value={userData.name}
//           onChange={(e) =>
//             setUserData((prev) => ({ ...prev, name: e.target.value }))
//           }
//         />
//       ) : (
//         <p>{userData.name}</p>
//       )}
//       <hr />
//       <div>
//         <p>CONTACT INFORMATION</p>
//         <div>
//           <p>Email id:</p>
//           <p>{userData.email}</p>
//           <p>Phone:</p>
//           {isEdit ? (
//             <input
//               type="text"
//               value={userData.phone}
//               onChange={(e) =>
//                 setUserData((prev) => ({ ...prev, phone: e.target.value }))
//               }
//             />
//           ) : (
//             <p>{userData.phone}</p>
//           )}
//           <p>Address:</p>
//           {isEdit ? (
//             <p>
//               <input
//                 type="text"
//                 value={userData.address.line1}
//                 onChange={(e) =>
//                   setUserData((prev) => ({
//                     ...prev,
//                     address,
//                     line1: e.target.value,
//                   }))
//                 }
//               />
//               <br />
//               <input
//                 type="text"
//                 value={userData.address.line2}
//                 onChange={(e) =>
//                   setUserData((prev) => ({
//                     ...prev,
//                     address,
//                     line2: e.target.value,
//                   }))
//                 }
//               />
//             </p>
//           ) : (
//             <p>
//               {userData.address.line1}
//               <br />
//               {userData.address.line2}
//             </p>
//           )}
//         </div>
//       </div>
//       <div>
//         <p>BASIC INFORMATION</p>
//         <div>
//           <p>Gender:</p>
//           {isEdit ?
//             <select value={userData.gender} onChange={(e) =>
//                   setUserData((prev) => ({
//                     ...prev,
//                     gender: e.target.value,
//                   }))
//                 }>
//               <option value="Male"></option>
//               <option value="Female"></option>
//             <select/>
//           : <p>{userData.gender}</p>
//           }
//         </div>
//       </div>
//       </div>

//   );
// };

// export default MyProfile;
