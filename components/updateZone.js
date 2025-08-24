import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const UpdateZone = ({ zone, onUpdate }) => {
    const [updatedZone, setUpdatedZone] = useState(zone);

    const handleChange = (e) => {
        setUpdatedZone({ ...updatedZone, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem('userToken');
          
            await axios.put(`http://192.168.43.175:8080/api/zones/${updatedZone.name}`, updatedZone, {
                headers: {
                  Authorization: `Bearer ${token}` 
                }
              });
              
            toast.success('تم تحديث المنطقة بنجاح');
            onUpdate(true);
        } catch (error) {
            toast.error('حدث خطأ أثناء تحديث المنطقة');
            console.error('Error updating zone:', error);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
            <div className="bg-white w-11/12  md:w-full max-w-2xl p-4 rounded shadow-lg text-right" >
                <h2 className="text-xl font-bold mb-4">تحديث المنطقة</h2>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1" htmlFor="name">اسم المنطقة </label>
                    <input
                        className="w-full px-3 py-2 border rounded"
                        type="text"
                        name="name"
                        value={updatedZone.name}
                        onChange={handleChange}
                        disabled
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1" htmlFor="description">الوصف</label>
                    <input
                        className="w-full px-3 py-2 border rounded"
                        type="text"
                        name="description"
                        value={updatedZone.description}
                        onChange={handleChange}
                    />
                </div>
                <div className="flex justify-end">
                    <button
                        className="bg-gray-500 text-white px-4 py-2 rounded mr-2"
                        onClick={() => onUpdate(false)}
                    >
                        إلغاء
                    </button>
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                        onClick={handleSubmit}
                    >
                        تحديث
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UpdateZone;
