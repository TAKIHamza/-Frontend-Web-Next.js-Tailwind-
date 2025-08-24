import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const AddZone = ({ onAdd }) => {
    const [newZone, setNewZone] = useState({ name: '', description: '' });

    const handleChange = (e) => {
        setNewZone({ ...newZone, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem('userToken');
            await axios.post('http://192.168.43.175:8080/api/zones', newZone, {
                headers: {
                  Authorization: `Bearer ${token}` 
                }
              });
            toast.success('تمت إضافة المنطقة بنجاح');
            onAdd(true);
        } catch (error) {
            toast.error('حدث خطأ أثناء إضافة المنطقة');
            console.error('Error adding zone:', error);
        }
    };

    return (
        <div className="fixed inset-0  bg-gray-600 bg-opacity-50 flex items-center justify-center">
            <div className="bg-white w-11/12  md:w-full max-w-2xl  p-4 rounded shadow-lg">
                <h2 className="text-xl font-bold mb-4">إضافة المنطقة</h2>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1" htmlFor="name">اسم </label>
                    <input
                        className="w-full px-3 py-2 border border-cyan-500 rounded"
                        type="text"
                        name="name"
                        value={newZone.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1" htmlFor="description">الوصف</label>
                    <input
                        className="w-full h-16 px-3 py-2 border border-cyan-500 rounded"
                        type="text"
                        name="description"
                        value={newZone.description}
                        onChange={handleChange}
                    />
                </div>
                <div className="flex justify-end">
                    <button
                        className="bg-gray-500 text-white px-4 py-2 rounded mr-2"
                        onClick={() => onAdd(false)}
                    >
                        إلغاء
                    </button>
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                        onClick={handleSubmit}
                    >
                        إضافة
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddZone;
