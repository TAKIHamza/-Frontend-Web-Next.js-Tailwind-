import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

function AddUser({ membre, closeModal, fetchMembres }) {
  const [nom, setNom] = useState(membre.personne.prenom);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('');

  const handleAddUser = async () => {
    if ( !nom || !email || !password || !confirmPassword || !role) {
        toast.error('رجاءا اكمل جميع الحقول');
        return;
      }
    if (password !== confirmPassword) {
      toast.error('كلمة المرور غير متطابقة');
      return;
    }

    try {
      const token = localStorage.getItem('userToken');
      await axios.post(`http://192.168.43.175:8080/api/utilisateurs/`, {
        nom,
        email,
        password,
        role,
        membre: {
            id: membre.id
          },
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('تمت إضافة المستخدم بنجاح');
      fetchMembres();
      closeModal();
    } catch (error) {
      console.error('خطأ أثناء إضافة المستخدم', error);
      toast.error('خطأ أثناء إضافة المستخدم');
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12  lg:w-3/6 p-6">
        <h2 className="text-xl font-semibold mb-4">إضافة مستخدم</h2>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">الدور</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="" disabled>اختر الدور</option>
            <option value="ADMIN">مدير</option>
            <option value="RESPO">مسؤول</option>
            <option value="USER">مستخدم</option>
            <option value="NULL">بدون</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">الاسم</label>
          <input
            type="text"
            placeholder="الاسم"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">البريد الإلكتروني</label>
          <input
            type="text"
            placeholder=" name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">كلمة المرور</label>
          <input
            type="text"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">تأكيد كلمة المرور</label>
          <input
            type="text"
            placeholder="تأكيد كلمة المرور"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        
        <div className="flex justify-end gap-2">
          <button 
            onClick={handleAddUser} 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            إضافة
          </button>
          <button 
            onClick={closeModal} 
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddUser;
