import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { salesData } from "../data/sampleData";

const LineChartCard = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md w-full h-72">
      <h3 className="text-lg font-semibold mb-2">Monthly Revenue</h3>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartCard;
