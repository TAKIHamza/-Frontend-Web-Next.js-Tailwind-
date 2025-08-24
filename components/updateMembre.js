import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

function UpdateMembre({ membre, closeModal, fetchMembres }) {
  const [updatedMembre, setUpdatedMembre] = useState({
    poste: membre.poste,
    zone: membre.zone.name,
    nom: membre.personne.nom,
    prenom: membre.personne.prenom,
    adresse: membre.personne.adresse,
    telephone: membre.personne.telephone,
    cni: membre.personne.cni,
    type: membre.personne.type,
  });
  const [zone, setZone] = useState(membre.zone.name || '');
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


  const handleChange = (event) => {
    const { name, value } = event.target;
    setUpdatedMembre(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const token = localStorage.getItem('userToken');
      // تحديث المستخدم
      const personneUpdates = {
        nom: updatedMembre.nom,
        prenom: updatedMembre.prenom,
        adresse: updatedMembre.adresse,
        telephone: updatedMembre.telephone,
        cni: updatedMembre.cni,
        type: updatedMembre.type,
      };

      await axios.put(`http://192.168.43.175:8080/api/personnes/${membre.personne.id}`, personneUpdates, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // تحديث العضو
      const membreUpdates = {
        poste: updatedMembre.poste,
        zone: {
          name: zone
        },
      };

      await axios.put(`http://192.168.43.175:8080/api/membres/${membre.id}`, membreUpdates, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      toast.success('تم تحديث العضو بنجاح');
      fetchMembres();
      closeModal();
    } catch (error) {
      console.error('خطأ أثناء تحديث العضو:', error);
      toast.error('خطأ أثناء تحديث العضو');
    }
  };

  return (
    <div className="z-50 w-11/12 mx-auto mt-4 md:mt-0 h-fit md:min-w-full absolute inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div className="rounded-lg border text-right bg-white shadow-md w-full max-w-2xl mx-auto p-8">
        <h3 className="text-2xl font-semibold mb-4">تحديث بيانات العضو</h3>
        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="flex flex-col">
            <label htmlFor="nom" className="text-sm font-medium text-gray-700 mb-1">الاسم:</label>
            <input
              type="text"
              id="nom"
              className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={updatedMembre.nom}
              onChange={handleChange}
              name="nom"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="prenom" className="text-sm font-medium text-gray-700 mb-1">اللقب:</label>
            <input
              type="text"
              id="prenom"
              className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={updatedMembre.prenom}
              onChange={handleChange}
              name="prenom"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="adresse" className="text-sm font-medium text-gray-700 mb-1">العنوان:</label>
            <input
              type="text"
              id="adresse"
              className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={updatedMembre.adresse}
              onChange={handleChange}
              name="adresse"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="telephone" className="text-sm font-medium text-gray-700 mb-1">الهاتف:</label>
            <input
              type="text"
              id="telephone"
              className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={updatedMembre.telephone}
              onChange={handleChange}
              name="telephone"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="cni" className="text-sm font-medium text-gray-700 mb-1">رقم البطاقة الوطنية:</label>
            <input
              type="text"
              id="cni"
              className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={updatedMembre.cni}
              onChange={handleChange}
              name="cni"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="poste" className="text-sm font-medium text-gray-700 mb-1">المنصب:</label>
            <input
              type="text"
              id="poste"
              className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={updatedMembre.poste}
              onChange={handleChange}
              name="poste"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="zone" className="text-sm font-medium text-gray-700 mb-1">المنطقة:</label>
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
          <div className="flex flex-col md:flex-row md:justify-end">
            <button
              type="submit"
              className="w-full lg:mr-28 lg:w-60 h-10 bg-teal-600 text-white text-sm font-medium rounded-md shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-2"
            >
              تحديث
            </button>
            <button
              onClick={() => closeModal(false)}
              className="w-full lg:w-60 h-10 bg-gray-300 text-gray-800 text-sm font-medium rounded-md shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 mt-2"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateMembre;
