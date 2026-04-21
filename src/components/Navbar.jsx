import React from 'react';

const Navbar = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-md shadow-indigo-200/50 w-full mb-8">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-sm">
            ESIC Form Submission
          </h1>
          <div className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium tracking-wide border border-white/30 hidden sm:block backdrop-blur-sm">
            Employee Onboarding
          </div>
        </div>
        <p className="text-indigo-100 text-sm text-center lg:text-right max-w-md font-medium">
          Fill in the employee details below. All fields are required. Uploads must be JPG (50–100 KB).
        </p>
      </div>
    </div>
  );
};

export default Navbar;
