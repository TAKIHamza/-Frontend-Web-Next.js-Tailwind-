import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

function UpdatePerson({ personne, closeModal,fetchPersonnes }) {
    const [cni, setCni] = useState(personne.cni);
    const [nom, setNom] = useState(personne.nom);
    const [prenom, setPrenom] = useState(personne.prenom);
    const [adresse, setAdresse] = useState(personne.adresse);
    const [telephone, setTelephone] = useState(personne.telephone);
    const [type, setType] = useState(personne.type);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!cni || !nom || !prenom || !adresse || !telephone ) {
            toast.error('رجاءا اكمل جميع الحقول');
            return;
        }

        const token = localStorage.getItem('userToken');
        const updatedPersonne = { cni, nom, prenom, adresse, telephone, type };
        
        try {
            const response = await axios.put(`http://192.168.43.175:8080/api/personnes/${personne.id}`, updatedPersonne, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.status === 200) {
                toast.success('Personne mise à jour avec succès.');
                fetchPersonnes();
                closeModal(true); // close modal and signal that update was successful
            }
        } catch (error) {
            console.error('Erreur lors de la mise à jour de la personne:', error);
            toast.error('Erreur lors de la mise à jour');
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
            <div className="rounded-lg border text-right bg-white shadow-md w-full max-w-2xl mx-auto p-8">
                <h3 className="text-2xl font-semibold mb-4">تحديث بيانات  شخص</h3>
                <form onSubmit={handleSubmit} className="space-y-2">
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
    className="w-full lg:mb-5 h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
    placeholder="أدخل رقم الهاتف"
    value={telephone}
    onChange={(e) => setTelephone(e.target.value)}
  />
</div>
{/* <div className="flex flex-col">
  <label htmlFor="type" className="text-sm font-medium text-gray-700 mb-1">النوع</label>
  <select
    id="type"
    className="w-full h-10 rounded-md border border-cyan-500 px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
    value={type}
    onChange={(e) => setType(e.target.value)}
  >
    <option value="">حدد النوع</option>
    <option value="0">المستهلك</option>
    <option value="1">العضو</option>
    <option value="2">كلاهما</option>
  </select>
</div> */}
                    <button type="submit" className="w-full  lg:mr-28 lg:w-60 h-10 bg-teal-600 text-white text-sm font-medium rounded-md shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-4">
                        تحديث
                    </button>
                    <button onClick={() => closeModal(false)} className="w-full  lg:w-60 h-10 bg-gray-300 text-gray-800 text-sm font-medium rounded-md shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 mt-2">
                        إلغاء
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UpdatePerson;
