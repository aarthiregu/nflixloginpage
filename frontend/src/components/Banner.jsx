import React from "react";

export default function Banner({ title, description }) {
  return (
    <div
      className="text-center text-white py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('https://picsum.photos/1920/600')" }}
    >
      <div className="bg-black bg-opacity-60 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-lg mb-6">{description}</p>
        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 rounded-l-md w-1/3 text-black"
          />
          <button className="bg-red-600 p-3 rounded-r-md">Get Started</button>
        </div>
      </div>
    </div>
  );
}

