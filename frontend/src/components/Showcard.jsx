import React from "react";

export default function ShowCard({ show }) {
  return (
    <div className="bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition duration-200">
      <img src={show.image} alt={show.name} className="w-full h-48 object-cover" />
      <div className="p-2">
        <p className="text-sm font-medium">{show.name}</p>
      </div>
    </div>
  );
}
