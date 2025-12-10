import React from "react";

export default function Navbar() {
  return (
    <div className="flex justify-between p-4 bg-black text-white">
      <div className="text-2xl font-bold">NETFLIX</div>
      <button className="bg-red-600 px-4 py-2 rounded">Sign In</button>
    </div>
  );
}
