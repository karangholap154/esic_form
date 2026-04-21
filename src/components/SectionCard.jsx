import React from 'react';

const SectionCard = ({ title, children, rightAction }) => (
  <div className="bg-white rounded-[20px] p-6 sm:p-5 mb-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)]">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center">
        <div className="w-1 h-5 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full mr-3"></div>
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      </div>
      {rightAction && rightAction}
    </div>
    {children}
  </div>
);

export default SectionCard;
