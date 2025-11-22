import React from "react";

const ErrorMessage: React.FC<{ message?: string }> = ({ message }) => (
  <div className="p-4 bg-red-100 text-red-700 rounded">{message || "An error occurred."}</div>
);

export default ErrorMessage;
