import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

function UpdateUserModal({ utilisateur, closeModal, fetchUtilisateurs }) {
  const [nom, setNom] = useState(utilisateur.nom);
  const [email, setEmail] = useState(utilisateur.email);
  const [role, setRole] = useState(utilisateur.role);

  const handleUpdateUser = async () => {
    try {
      const token = localStorage.getItem('userToken');
      await axios.put(`http://192.168.43.175:8080/api/utilisateurs/${utilisateur.id}`, {
        nom,
        email,
        role,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('تم تحديث بيانات المستخدم بنجاح');
      fetchUtilisateurs();
      closeModal();
    } catch (error) {
      console.error('خطأ أثناء تحديث بيانات المستخدم', error);
      toast.error('خطأ أثناء تحديث بيانات المستخدم');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-gray-900 bg-opacity-50 flex items-center justify-center">
      <div className="relative bg-white w-11/12  lg:w-2/6 p-4 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">تحديث المستخدم</h2>
       
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="block w-full p-2 mb-4 border rounded"
        >
          <option value="ADMIN">ADMIN</option>
          <option value="RESPO">RESPO</option>
          <option value="USER">USER</option>
          <option value="NULL">بدون</option>
        </select>
        <div className="flex justify-end">
          <button
            onClick={handleUpdateUser}
            className="px-4 py-2 mr-2 text-white bg-blue-500 rounded hover:bg-blue-600 focus:outline-none focus:bg-blue-600"
          >
            تحديث
          </button>
          <button
            onClick={closeModal}
            className="px-4 py-2 text-gray-600 bg-gray-300 rounded hover:bg-gray-400 focus:outline-none focus:bg-gray-400"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateUserModal;
