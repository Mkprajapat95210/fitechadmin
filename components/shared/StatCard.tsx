import React from 'react';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.FC<any>; iconBg: string }> = ({ title, value, icon: Icon, iconBg }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between">
    <div>
      <p className="text-gray-500">{title}</p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
    <div className={`p-3 rounded-full ${iconBg}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </div>
);

export default StatCard;
