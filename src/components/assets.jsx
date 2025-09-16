import React from "react";

// Example data — you can extend this with real images & more fields
const specialities = [
  {
    id: 1,
    name: "Cardiology",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  {
    id: 2,
    name: "Dermatology",
    image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
  },
  {
    id: 3,
    name: "Neurology",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135823.png",
  },
  {
    id: 4,
    name: "Pediatrics",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135716.png",
  },
  {
    id: 5,
    name: "Orthopedics",
    image: "https://cdn-icons-png.flaticon.com/512/4320/4320337.png",
  },
  {
    id: 6,
    name: "Obstetrics & Gynecology",
    image: "https://cdn-icons-png.flaticon.com/512/4320/4320325.png", // 👈 free medical icon
  },
];

const SpecialityData = () => {
  return (
    <section className="py-12 px-6 md:px-12 lg:px-20">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-10">
        Browse by Speciality
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {specialities.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all cursor-pointer hover:scale-105"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-contain mb-4"
            />
            <p className="text-gray-700 font-medium text-center">{item.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialityData;
