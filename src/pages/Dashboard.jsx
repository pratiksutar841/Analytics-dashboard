import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import LineChartCard from "../components/LineChartCard";
import BarChartCard from "../components/BarChartCard";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />
      <div className="ml-64">
        <Navbar />

        {/* Summary Cards */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <SummaryCard title="Users" value="1,234" />
          <SummaryCard title="Revenue" value="$12,345" />
          <SummaryCard title="Bounce Rate" value="37%" />
        </div>

        {/* Charts */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <LineChartCard />
          <BarChartCard />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
