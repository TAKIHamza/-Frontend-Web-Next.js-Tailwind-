import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import ConfirmModal from './ConfirmModal'; // Assuming you have this component
import UpdateCompteur from './updateCompteur';

function truncateText(text, maxLength) {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
}

function Compteurs() {
  const [compteurs, setCompteurs] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCompteur, setSelectedCompteur] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    fetchCompteurs();
  }, []);

  const fetchCompteurs = async () => {
    try {
      const token = localStorage.getItem('userToken');
      const response = await axios.get('http://192.168.43.175:8080/api/compteurs', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setCompteurs(response.data);
    } catch (error) {
      console.error('Error loading compteurs', error);
      toast.error('Failed to load compteurs');
    }
  };

  const handleDelete = async (compteurId) => {
    try {
      const token = localStorage.getItem('userToken');
      await axios.delete(`http://192.168.43.175:8080/api/compteurs/${compteurId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('Compteur deleted successfully');
      fetchCompteurs();
    } catch (error) {
      console.error('Error deleting compteur', error);
      toast.error('Failed to delete compteur');
    }
    setModalOpen(false);
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };
   const openUpdateModal = (compteur) => {
    setSelectedCompteur(compteur);
    setShowUpdateModal(true);
  };

  const filteredCompteurs = compteurs.filter(compteur =>
    compteur.id.toString().startsWith(search) ||
    compteur.zone.name.toLowerCase().includes(search.toLowerCase())||
    compteur.numeroSerie.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="rounded-lg border text-right bg-white shadow-md w-full min-h-screen mx-auto p-6">
      <div className='flex flex-grow justify-between'>
        <input
          type="text"
          placeholder="البحث"
          value={search}
          onChange={handleSearchChange}
          className="mb-4 p-2 border rounded border-cyan-600 w-full md:w-80"
        />
        <h3 className="text-lg text-gray-800 md:text-2xl font-semibold ml-2 mt-3 md:mb-4">العدادات</h3>
      </div>
      {isModalOpen && (
        <ConfirmModal
          text="Are you sure you want to delete this item?"
          onDelete={() => handleDelete(selectedCompteur.id)}
          onDismiss={() => setModalOpen(false)}
        />
      )}
      {showUpdateModal && (
          <UpdateCompteur
            compteur={selectedCompteur}
            closeModal={() => setShowUpdateModal(false)}
            fetchCompteurs={fetchCompteurs}
          />
        )}
      <div className="overflow-x-auto">
        <table className="table-auto w-full">
          <thead>
            <tr className="bg-blue-100 text-sm text-center text-slate-800">
              <th className="px-4 py-2 w-16">ID</th>
              <th className="px-4 py-2 w-32">الرقم التسلسلي</th>
              <th className="px-4 py-2 w-32">البيان الأخير</th>
              <th className="px-4 py-2 w-32">تاريخ التركيب</th>
              <th className="px-4 py-2 w-32">المنطقة</th>
              <th className="px-4 py-2 w-32"></th>
            </tr>
          </thead>
          <tbody>
            {filteredCompteurs.map(compteur => (
              <tr key={compteur.id} className="border-b text-sm text-center font-medium">
                <td className="px-4 py-2">{truncateText(compteur.id.toString(), 15)}</td>
                <td className="px-4 py-2">{truncateText(compteur.numeroSerie, 15)}</td>
                <td className="px-4 py-2">{truncateText(compteur.dernierReleve, 15)}</td>
                <td className="px-4 py-2">{truncateText(compteur.dateInstallation, 15)}</td>
                <td className="px-4 py-2">{truncateText(compteur.zone.name, 15)}</td>
                <td className="px-4 py-2 flex justify-center gap-2">
                  <button onClick={() => { setSelectedCompteur(compteur); setModalOpen(true); }}>
                    <svg className='w-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4 7H20" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M6 7V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V7" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                  </button>
                  <button onClick={()=>openUpdateModal(compteur)}>
                  <svg className='w-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M20.1497 7.93997L8.27971 19.81C7.21971 20.88 4.04971 21.3699 3.27971 20.6599C2.50971 19.9499 3.06969 16.78 4.12969 15.71L15.9997 3.84C16.5478 3.31801 17.2783 3.03097 18.0351 3.04019C18.7919 3.04942 19.5151 3.35418 20.0503 3.88938C20.5855 4.42457 20.8903 5.14781 20.8995 5.90463C20.9088 6.66146 20.6217 7.39189 20.0997 7.93997H20.1497Z" stroke="#197d8a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M21 21H12" stroke="#197d8a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
               
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Compteurs;
