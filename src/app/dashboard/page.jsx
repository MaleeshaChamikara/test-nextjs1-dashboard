'use client';

import { useState, useEffect } from 'react';
import Filters from '../components/Filters';
import BranchBarChart from '../components/BranchBarChart';
import StatusPieChart from '../components/StatusPieChart';

export default function Dashboard() {
  const [filters, setFilters] = useState({ branch: "", status: "", date: "" });
  const [summary, setSummary] = useState({});
  const [branchData, setBranchData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      let url = '/api/dashboard';
      // Add query params if using filters
      const params = new URLSearchParams();
      if (filters.branch) params.append('branch', filters.branch);
      if (filters.status) params.append('status', filters.status);
      if (filters.date) params.append('date', filters.date);
      if ([...params].length) url += `?${params.toString()}`;

      const res = await fetch(url);
      const data = await res.json();
      setSummary(data.summary);
      setBranchData(data.branchData);
      setStatusData(data.statusData);
      setLoading(false);
    }
    fetchData();
  }, [filters]);

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all duration-300">
          Client Report
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
        <Filters filters={filters} setFilters={setFilters} />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="bg-white p-5 rounded-xl shadow text-center">
              <p className="text-gray-400">Total Orders</p>
              <p className="text-2xl font-bold text-gray-800">{summary.total}</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow text-center">
              <p className="text-gray-400">Pending Orders</p>
              <p className="text-2xl font-bold text-yellow-500">{summary.pending}</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow text-center">
              <p className="text-gray-400">Completed Orders</p>
              <p className="text-2xl font-bold text-green-500">{summary.completed}</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow text-center">
              <p className="text-gray-400">Cancelled Orders</p>
              <p className="text-2xl font-bold text-red-500">{summary.cancelled}</p>
            </div>
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Branch Performance</h2>
          <BranchBarChart data={branchData} filters={filters} />
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Status Distribution</h2>
          <StatusPieChart data={statusData} filters={filters} />
        </div>
      </div>
    </div>
  );
}
