'use client';

import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

export default function BranchBarChart({ filters }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      let query = [];

      if (filters.branch) query.push(`branch=${filters.branch}`);
      if (filters.status) query.push(`status=${filters.status}`);

      const url = `/api/orders?${query.join("&")}`;
      const res = await fetch(url);
      const json = await res.json();

      setData(json);
    };

    loadData();
  }, [filters.branch, filters.status]);

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="branch" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
