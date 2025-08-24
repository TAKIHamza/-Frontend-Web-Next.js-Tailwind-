import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, Toaster } from 'sonner';
import ChangePassword from './changePassword';

const Parameters = () => {
  const [parameters, setParameters] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedParameter, setSelectedParameter] = useState(null);
  const [newValue, setNewValue] = useState('');
  const [userToken, setUserToken] = useState('');
  const [currentView, setCurrentView] = useState(0);

  useEffect(() => {
    const fetchParameters = async () => {
      try {
        const token = localStorage.getItem('userToken');
        setUserToken(token);
        const response = await axios.get('http://192.168.43.175:8080/api/parametres', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setParameters(response.data.reverse());
      } catch (error) {
        console.error('Error fetching parameters', error);
        toast.error('حدث خطأ أثناء جلب البيانات');
      }
    };

    fetchParameters();
  }, []);

  const handleShowModal = (parameter) => {
    setSelectedParameter(parameter);
    setNewValue(parameter.value);
    setShowModal(true);
  };
  const handleViewChange = (viewIndex) => {
    setCurrentView(viewIndex);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedParameter(null);
  };

  const handleUpdateParameter = async () => {
    if (selectedParameter) {
      try {
        const response = await axios.put(`http://192.168.43.175:8080/api/parametres/${selectedParameter.name}`, {
          ...selectedParameter,
          value: newValue,
        }, {
          headers: {
            Authorization: `Bearer ${userToken}`
          }
        });
        setParameters((prevParameters) =>
          prevParameters.map((param) =>
            param.name === selectedParameter.name ? response.data : param
          )
        );
        handleCloseModal();
        toast.success('تم تحديث البارامتر بنجاح');
      } catch (error) {
        console.error('Error updating parameter', error);
        toast.error('حدث خطأ أثناء تحديث البارامتر');
      }
    }
  };

  return (
    <div className="rounded-lg border text-right bg-white shadow-md w-full min-h-screen mx-auto p-8">
     <div className='flex space-x-4 mb-4 justify-center'>
        <button
          onClick={() => handleViewChange(0)}
          className={`px-4 py-2 ${currentView === 0 ? 'border-b-2 border-teal-700' : 'text-gray-700'}`}
        >
           البارامترات
        </button>
        <button
          onClick={() => handleViewChange(1)}
          className={`px-4 py-2 ${currentView === 1 ? 'border-b-2 border-teal-700' : 'text-gray-700'}`}
        >
           حسابي 
        </button>
        
      </div>
     
          {currentView === 1 && <ChangePassword />}
          {currentView === 0 && 
          
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {parameters.map((parameter) => (
          <div key={parameter.name} className="bg-slate-200 rounded-lg shadow-md p-6">
            
            <h2 className="text-lg text-left font-semibold mb-2">{parameter.name}</h2>
            <p className="text-gray-700 mb-4">القيمة: {parameter.value}</p>
            <button
              onClick={() => handleShowModal(parameter)}
              className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-500"
            >
              تحديث
            </button>
          </div>
        ))}
      </div>}

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">تحديث البارامتر</h2>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">الاسم</label>
              <input
                type="text"
                value={selectedParameter?.name}
                readOnly
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">القيمة</label>
              <input
                type="text"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleCloseModal}
                className="bg-gray-500 text-white px-4 py-2 rounded mr-2 hover:bg-gray-600"
              >
                إغلاق
              </button>
              <button
                onClick={handleUpdateParameter}
                className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-500"
              >
                حفظ التغييرات
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Parameters;
