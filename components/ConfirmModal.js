import React from 'react';

function ConfirmModal({ text, onDelete, onDismiss }) {
  return (
    <div className="fixed inset-0 px-6 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded shadow-lg">
        <h2 className="text-lg font-mono">{text}</h2>
        <div className="mt-4 flex justify-end space-x-3">
          <button onClick={onDismiss} className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400">
          الغاء
          </button>
          <button onClick={onDelete} className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600">
          تأكيد
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
