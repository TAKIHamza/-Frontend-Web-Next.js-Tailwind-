import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import ConfirmModal from './ConfirmModal';
import UpdateMembre from './updateMembre';
import AddUser from './AddUser';
import UpdateUserModal from './updateUser';

function truncateText(text, maxLength) {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
}

function Users() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedUtilisateur, setSelectedUtilisateur] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isModalUpdateOpen, setModalUpdateOpen] = useState(false);
 
  useEffect(() => {
    fetchUtilisateurs();
  }, []);

  const fetchUtilisateurs = async () => {
    try {
      const token = localStorage.getItem('userToken');
      const response = await axios.get('http://192.168.43.175:8080/api/membres/utilisateurs', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setUtilisateurs(response.data);
    } catch (error) {
      console.error('حدث خطأ أثناء تحميل المستخدمين', error);
      toast.error('حدث خطأ أثناء تحميل المستخدمين');
    }
  };

  const handleDelete = async (utilisateurId) => {
    try {
      const token = localStorage.getItem('userToken');
      await axios.delete(`http://192.168.43.175:8080/api/utilisateurs/${utilisateurId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('تم حذف المستخدم بنجاح');
      fetchUtilisateurs();
    } catch (error) {
      console.error('حدث خطأ أثناء الحذف', error);
      toast.error('حدث خطأ أثناء الحذف');
    }
    setModalOpen(false);
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  const filteredUtilisateurs = utilisateurs.filter(utilisateur =>
    utilisateur.utilisateur.nom.toLowerCase().includes(search.toLowerCase()) ||
    utilisateur.utilisateur.email.toLowerCase().includes(search.toLowerCase()) ||
    utilisateur.utilisateur.id.toString().startsWith(search)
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
        <h3 className="text-lg text-gray-800 md:text-2xl font-semibold ml-2 mt-3 md:mb-4"> المستخدمون </h3>
      </div>
      {isModalOpen && (
        <ConfirmModal
          text="هل أنت متأكد أنك تريد حذف هذا العنصر؟"
          onDelete={() => handleDelete(selectedUtilisateur.id)}
          onDismiss={() => setModalOpen(false)}
        />
      )}
      {isModalUpdateOpen && selectedUtilisateur && (
        <UpdateUserModal
          utilisateur={selectedUtilisateur.utilisateur}
          closeModal={() => setModalUpdateOpen(false)}
          fetchUtilisateurs={fetchUtilisateurs}
        />
      )}
    
      <div className="overflow-x-auto">
        <table className="table-auto w-full">
          <thead>
            <tr className="bg-pink-100 text-sm text-center text-slate-800">
              <th className="px-4 py-2 w-16">ID</th>
              <th className="px-4 py-2 w-32">ROLE</th>
              <th className="px-4 py-2 w-32">Email </th>
              <th className="px-4 py-2 w-32">Nom</th>
              <th className="px-4 py-2 w-32">MembreId</th>
              <th className="px-4 py-2 w-32"></th>
            </tr>
          </thead>
          <tbody>
            {filteredUtilisateurs.map(utilisateur => (
              <tr key={utilisateur.id} className="border-b text-sm text-center font-medium">
                <td className="px-4 py-2">{utilisateur.utilisateur.id}</td>
                <td className="px-4 py-2">{truncateText(utilisateur.utilisateur.role, 10)}</td>
                <td className="px-4 py-2">{truncateText(utilisateur.utilisateur.email, 15)}</td>
                <td className="px-4 py-2">{truncateText(utilisateur.utilisateur.nom, 15)}</td>
                <td className="px-4 py-2">{utilisateur.id}</td>
                
                <td className="px-4 py-2 flex flex-grow justify-end gap-2">
                  <button onClick={() => { setSelectedUtilisateur(utilisateur); setModalOpen(true); }}>
                    <svg className='w-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000">
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                      <g id="SVGRepo_iconCarrier">
                        <path d="M4 7H20" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path d="M6 7V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V7" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                      </g>
                    </svg>
                  </button>
                  <button onClick={() => { setSelectedUtilisateur(utilisateur); setModalUpdateOpen(true); }}>
                    <svg className='w-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                      <g id="SVGRepo_iconCarrier">
                        <path d="M20.1497 7.93997L8.27971 19.81C7.21971 20.88 4.04971 21.3699 3.27971 20.6599C2.50971 19.9499 3.06969 16.78 4.12969 15.71L15.9997 3.84C16.5478 3.31801 17.2783 3.03097 18.0351 3.04019C18.7919 3.04942 19.5151 3.35418 20.0503 3.88938C20.5855 4.42457 20.8903 5.14781 20.8995 5.90463C20.9088 6.66146 20.6217 7.39189 20.0997 7.93997H20.1497Z" stroke="#197d8a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path d="M21 21H12" stroke="#197d8a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                      </g>
                    </svg>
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

export default Users;
