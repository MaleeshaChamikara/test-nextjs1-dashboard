'use client';

export default function Filters({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl shadow">

      <select
        value={filters.branch}
        onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
        className="border p-2 rounded-lg"
      >
        <option value="">Branch</option>
        <option value="colombo">Colombo</option>
        <option value="jaffna">Jaffna</option>
        <option value="galle">Galle</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        className="border p-2 rounded-lg"
      >
        <option value="">Status</option>
        <option value="delivered">Delivered</option>
        <option value="pending">Pending</option>
        <option value="return">Return</option>
      </select>

      <input
        type="date"
        value={filters.date}
        onChange={(e) => setFilters({ ...filters, date: e.target.value })}
        className="border p-2 rounded-lg"
      />
    </div>
  );
}
