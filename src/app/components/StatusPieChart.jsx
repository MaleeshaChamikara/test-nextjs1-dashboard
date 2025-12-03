'use client';

import { useEffect, useState } from 'react';
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function StatusPieChart({ filters }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      let query = [];

      if (filters.branch) query.push(`branch=${filters.branch}`);
      if (filters.status) query.push(`status=${filters.status}`);

      const url = `/api/orders?${query.join("&")}`;
      const res = await fetch(url);
      const json = await res.json();

      const grouped = {};
      json.forEach((o) => {
        grouped[o.status] = (grouped[o.status] || 0) + o.count;
      });

      const pieData = Object.keys(grouped).map((k) => ({
        name: k,
        value: grouped[k],
      }));

      setData(pieData);
    };

    loadData();
  }, [filters.branch, filters.status]);

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label
          >
            {data.map((_, i) => (
              <Cell key={i} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
