import React from 'react';

const StatCard = ({ title, value, icon,  }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-full max-w-sm mx-auto">
      <div className="flex items-center w-full">
        <div className="p-3 bg-teal-500 text-slate-100 rounded-full">
          {icon}
        </div>
        <div className="ml-4 w-full  text-right">
          <h2 className="text-gray-700 text-base font-semibold">{title}</h2>
          <p className="text-xl font-bold text-teal-800">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
