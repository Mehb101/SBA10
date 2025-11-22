import React from "react";

const Spinner: React.FC = () => (
  <div className="flex items-center justify-center py-6">
    <div  className="w-8 h-8 border-4 border-gray-300 rounded-full border-t-gray-600 animate-spin" />  Loading....
  </div>
);

export default Spinner;
