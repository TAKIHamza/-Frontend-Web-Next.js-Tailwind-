import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

function AddPerson() {
  const [cni, setCni] = useState('');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [telephone, setTelephone] = useState('');
  const [type, setType] = useState(4);

  const [poste, setPoste] = useState('');
  const [zone, setZone] = useState('');
  const [zones, setZones] = useState([]);

  useEffect(() => {
    // Fetch zones from the backend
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!cni || !nom || !prenom || !adresse || !telephone || type === 4) {
      toast.error('رجاءا اكمل جميع الحقول');
      return;
    }

    const token = localStorage.getItem('userToken'); // Récupérer le token du localStorage
    const personne = { cni, nom, prenom, adresse, telephone, type };

    try {
     
      const personneResponse = await axios.post('http://192.168.43.175:8080/api/personnes', personne, {
        headers: {
          Authorization: `Bearer ${token}` 
        }
      });

      if (personneResponse.status === 201) {
        const createdPersonne = personneResponse.data;
        console.log('Personne ajoutée:', createdPersonne);

        // Si le type est "العضو" ou "كلاهما", créer le membre associé
        if (type === 1 || type === 2) {
          const membre = {
            poste,
            zone: {
              name: zone
            },
            personne: {
              id: createdPersonne.id
            }
          };

          const membreResponse = await axios.post('http://192.168.43.175:8080/api/membres', membre, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          if (membreResponse.status === 201) {
            console.log('Membre ajouté:', membreResponse.data);
            toast.success('تم اضافة العضو بنجاح');
          }
        } else {
          toast.success('تمت إضافة المستهلك بنجاح');
        }

        setCni('');
        setNom('');
        setPrenom('');
        setAdresse('');
        setTelephone('');
        setType(4);
        setPoste('');
        setZone('');
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la personne:', error);
      if (error.response && error.response.status === 409) {
        toast.error('الشخص موجود في قاعدة البيانات');
      } else {
        toast.error('حدث خطأ أثناء إضافة شخص');
      }
    }
  };

  return (
    <div className="rounded-lg border text-right bg-white shadow-md w-full mx-auto p-8">
      <div>
        <h3 className="text-2xl font-semibold mb-4">إضافة شخص</h3>
        <p className="text-sm mb-6 text-gray-600">املأ الاستمارة أدناه لإضافة شخص جديد.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col">
          <label htmlFor="cni" className="text-sm font-medium text-gray-700 mb-1">البطاقة الوطنية</label>
          <input
            type="text"
            id="cni"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="أدخل رقم لبطاقة الوطنية للتعريف"
            value={cni}
            onChange={(e) => setCni(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="nom" className="text-sm font-medium text-gray-700 mb-1">الاسم</label>
          <input
            type="text"
            id="nom"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="أدخل اللقب"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="prenom" className="text-sm font-medium text-gray-700 mb-1">اللقب</label>
          <input
            type="text"
            id="prenom"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="أدخل الاسم"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="adresse" className="text-sm font-medium text-gray-700 mb-1">العنوان</label>
          <input
            type="text"
            id="adresse"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="أدخل العنوان"
            value={adresse}
            onChange={(e) => setAdresse(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="telephone" className="text-sm font-medium text-gray-700 mb-1">الهاتف</label>
          <input
            type="text"
            id="telephone"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="أدخل رقم الهاتف"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="type" className="text-sm font-medium text-gray-700 mb-1">النوع</label>
          <select
            id="type"
            className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={type}
            onChange={(e) => setType(parseInt(e.target.value))}
          >
            <option value={4}>حدد النوع</option>
            <option value={0}>المستهلك</option>
            <option value={1}>العضو</option>
            <option value={2}>كلاهما</option>
          </select>
        </div>

        {/* Champs supplémentaires pour "العضو" و "كلاهما" */}
        {(type === 1 || type === 2) && (
          <>
            <div className="flex flex-col">
              <label htmlFor="poste" className="text-sm font-medium text-gray-700 mb-1">المنصب</label>
              <input
                type="text"
                id="poste"
                className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="أدخل المنصب"
                value={poste}
                onChange={(e) => setPoste(e.target.value)}
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="zone" className="text-sm font-medium text-gray-700 mb-1">المنطقة</label>
              <select
                id="zone"
                className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
              >
                <option value="">حدد المنطقة</option>
                {zones.map((z) => (
                  <option key={z.name} value={z.name}>{z.name}</option>
                ))}
              </select>
            </div>
          </>
        )}

        <button type="submit" className="w-full lg:w-60 h-10 bg-teal-600 text-white text-sm font-medium rounded-md shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-4">
          إضافة
        </button>
      </form>
    </div>
  );
}

export default AddPerson;
