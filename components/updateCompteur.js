import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

function UpdateCompteur({ compteur, closeModal, fetchCompteurs }) {
  const [numeroSerie, setNumeroSerie] = useState(compteur.numeroSerie || '');
  const [dateInstallation, setDateInstallation] = useState(compteur.dateInstallation || '');
  const [dernierReleve, setDernierReleve] = useState(compteur.dernierReleve || '');
  const [personneId, setPersonneId] = useState(compteur.personne.id || '');
  const [zone, setZone] = useState(compteur.zone.name || '');
  const [zones, setZones] = useState([]); // State for zones

  useEffect(() => {
    const fetchZones = async () => {
      try {
        const token = localStorage.getItem('userToken');
        const response = await axios.get('http://192.168.43.175:8080/api/zones', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setZones(response.data);
      } catch (error) {
        console.error('Error fetching zones:', error);
      }
    };

    fetchZones();
  }, []);

  const handleUpdateCompteur = async () => {
    if (!numeroSerie || !dateInstallation || !dernierReleve || !personneId || !zone) {
      toast.error('رجاءا اكمل جميع الحقول');
      return;
    }

    try {
      const token = localStorage.getItem('userToken');
      await axios.put(`http://192.168.43.175:8080/api/compteurs/${compteur.id}`, {
        numeroSerie,
        dateInstallation,
        dernierReleve,
        personne: {
          id: personneId
        },
        zone: {
          name: zone
        }
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('تم تحديث العداد بنجاح');
      fetchCompteurs();
      closeModal();
    } catch (error) {
      console.error('خطأ أثناء تحديث العداد', error);
      toast.error('خطأ أثناء تحديث العداد');
    }
  };

  return (
    <div className="fixed inset-0 flex items-center text-right justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 lg:w-3/6 p-6">
        <h2 className="text-xl font-semibold mb-4">تحديث عداد</h2>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">رقم السلسلة</label>
          <input
            type="text"
            placeholder="رقم السلسلة"
            value={numeroSerie}
            onChange={(e) => setNumeroSerie(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">تاريخ التركيب</label>
          <input
            type="date"
            value={dateInstallation}
            onChange={(e) => setDateInstallation(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">آخر قراءة</label>
          <input
            type="text"
            placeholder="آخر قراءة"
            value={dernierReleve}
            onChange={(e) => setDernierReleve(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="zone" className="text-sm font-medium text-gray-700 mb-1">المنطقة</label>
          <select
            id="zone"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
          >
            <option value="">حدد المنطقة</option>
            {zones.map((z) => (
              <option key={z.id} value={z.name}>{z.name}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2">
          <button
            onClick={handleUpdateCompteur}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            تحديث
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

export default UpdateCompteur;
