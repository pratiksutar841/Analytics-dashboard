import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { salesData } from "../data/sampleData";

const BarChartCard = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md w-full h-72">
      <h3 className="text-lg font-semibold mb-2">Monthly Users</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="users" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartCard;
