import React from "react";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md h-16 flex items-center justify-between px-6 ml-64">
      <h2 className="text-xl font-semibold">Welcome Back 👋</h2>
      <div className="flex gap-4 items-center">
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-1 rounded-md"
        />
        <div className="w-8 h-8 rounded-full bg-gray-300" />
      </div>
    </div>
  );
};

export default Navbar;
