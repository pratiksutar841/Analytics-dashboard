import React from "react";

const SummaryCard = ({ title, value }) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow-md w-full">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
};

export default SummaryCard;
