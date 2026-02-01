import { useState } from "react";

const AlertModal = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black-0 bg-opacity-50 flex items-center justify-center z-50 transition-opacity">
      <div className="bg-white p-4 rounded shadow-lg w-[200px] h-[80px] flex flex-col justify-between transform transition-all scale-100">
        <p className="text-center text-sm">{message}</p>
        <button
          onClick={onClose}
          className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded text-sm mx-auto transition-colors duration-200"
        >
          متوجه شدم
        </button>
      </div>
    </div>
  );
};
export default AlertModal;
