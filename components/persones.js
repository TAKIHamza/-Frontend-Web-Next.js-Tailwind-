import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import ConfirmModal from './ConfirmModal'; 
import UpdatePerson from './UpdatePerson';
import { useRouter } from "next/navigation";

function truncateText(text, maxLength) {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
}

function Persones() {
  const [personnes, setPersonnes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedPersonne, setSelectedPersonne] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isModalUpdateOpen, setModalUpdateOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    
    fetchPersonnes();
  }, []);

  const fetchPersonnes = async () => {
    try {
      const token = localStorage.getItem('userToken');
      const response = await axios.get('http://192.168.43.175:8080/api/personnes', {
        headers: {
          Authorization: `Bearer ${token}` 
        }
      });
      setPersonnes(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des personnes', error);
      toast.error('حدث خطأ أثناء تحميل');
    }
  };
  const handleDelete = async (personneId) => {
    try {
      const token = localStorage.getItem('userToken');
      await axios.delete(`http://192.168.43.175:8080/api/personnes/${personneId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('Personne supprimée avec succès');
      fetchPersonnes(); 
    } catch (error) {
      console.error('Erreur lors de la suppression', error);
      toast.error('Erreur lors de la suppression');
    }
    setModalOpen(false);
  };
  
  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  const filteredPersonnes = personnes.filter(personne =>
    personne.nom.toLowerCase().includes(search.toLowerCase()) ||
    personne.prenom.toLowerCase().includes(search.toLowerCase()) ||
    personne.id.toString().startsWith(search)
  );
  const navigateToProfile = (id) => {
    router.push(`/profile/${id}`);
  };

  return (
    <div className="rounded-lg border text-right bg-white shadow-md w-full min-h-screen mx-auto p-6">
     <div className='flex flex-grow justify-between'>
      <input
        type="text"
        placeholder="البحث"
        value={search}
        onChange={handleSearchChange}
        className="mb-4 p-2 border rounded  border-cyan-600 w-full md:w-80"
      />
      
     
       <h3 className=" text-lg text-gray-800 md:text-2xl font-semibold ml-2 mt-3 md:mb-4"> المستهلكين</h3>
      </div>
      {/* model de confirmation */}
      {isModalOpen && (
        <ConfirmModal
        text="هل أنت متأكد أنك تريد حذف هذا العنصر ؟"
        onDelete={() => handleDelete(selectedPersonne.id)}
        onDismiss={() => setModalOpen(false)}
      />
      )}
     {/* model de modification */}
       {isModalUpdateOpen && selectedPersonne && (
        <UpdatePerson
          personne={selectedPersonne}
          closeModal={() => setModalUpdateOpen(false)}
          fetchPersonnes={fetchPersonnes}
        />
      )}
      <div className="overflow-x-auto">
        <table className="table-auto w-full">
          <thead>
            <tr className="bg-teal-100 text-sm text-center text-slate-800">
              <th className="px-4 py-2 w-16">ID</th>
              <th className="px-4 py-2 w-32"> CNI</th>
              <th className="px-4 py-2 w-32">الاسم</th>
              <th className="px-4 py-2 w-32">اللقب</th>
              <th className="px-4 py-2 w-48">العنوان</th>
              <th className="px-4 py-2 w-32">الهاتف</th>
              <th className="px-4 py-2 w-32"></th>
            </tr>
          </thead>
          <tbody>
            {filteredPersonnes.map(personne => (
              <tr key={personne.id} className="border-b text-sm text-center font-medium ">
                <td className="px-4 py-2 ">{personne.id}</td>
                <td className="px-4 py-2">{truncateText(personne.cni, 10)}</td>
                <td className="px-4 py-2">{truncateText(personne.prenom, 15)}</td>
                <td className="px-4 py-2 ">{truncateText(personne.nom, 15)}</td>
                <td className="px-4 py-2">{truncateText(personne.adresse, 15)}</td>
                <td className="px-4 py-2">{truncateText(personne.telephone, 10)}</td>
                <td className="px-4 py-2 flex flex-grow justify-evenly">
                <button onClick={() => {setSelectedPersonne(personne); setModalOpen(true);}}>
                <svg className='w-6' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4 7H20" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M6 7V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V7" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                </button>
                <button onClick={() => {setSelectedPersonne(personne); setModalUpdateOpen(true);}}>
                <svg className='w-5' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M20.1497 7.93997L8.27971 19.81C7.21971 20.88 4.04971 21.3699 3.27971 20.6599C2.50971 19.9499 3.06969 16.78 4.12969 15.71L15.9997 3.84C16.5478 3.31801 17.2783 3.03097 18.0351 3.04019C18.7919 3.04942 19.5151 3.35418 20.0503 3.88938C20.5855 4.42457 20.8903 5.14781 20.8995 5.90463C20.9088 6.66146 20.6217 7.39189 20.0997 7.93997H20.1497Z" stroke="#197d8a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M21 21H12" stroke="#197d8a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                </button>
                <button onClick={() => navigateToProfile(personne.id)}>
                <svg className='w-6 ' fill="#000000" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g opacity="0.2"> <path d="M127.99414,55.99231c-80,0-112,72.00781-112,72.00781s32,71.99219,112,71.99219,112-71.99219,112-71.99219S207.99414,55.99231,127.99414,55.99231Zm0,112.0083a40,40,0,1,1,40-40A40.0001,40.0001,0,0,1,127.99414,168.00061Z"></path> </g> <g> <path d="M247.30469,124.75061c-.35157-.79-8.81934-19.57617-27.65332-38.41113-25.084-25.08692-56.7793-38.34766-91.65723-38.34766S61.4209,61.25256,36.33691,86.33948c-18.834,18.835-27.30175,37.62109-27.65332,38.41113a8.00282,8.00282,0,0,0,0,6.49805c.35157.791,8.82032,19.57226,27.6543,38.40429,25.084,25.08106,56.77832,38.33887,91.65625,38.33887S194.56641,194.734,219.65039,169.653c18.834-18.832,27.30273-37.61328,27.6543-38.40429A8.00282,8.00282,0,0,0,247.30469,124.75061ZM127.99414,191.99182c-30.78027,0-57.67383-11.18555-79.93457-33.24609a133.46132,133.46132,0,0,1-23.11328-30.7461,133.4854,133.4854,0,0,1,23.11328-30.7539C70.32031,75.1803,97.21484,63.99182,127.99414,63.99182S185.668,75.1803,207.92871,97.24573A133.46356,133.46356,0,0,1,231.043,128.00061C223.83008,141.4508,192.42578,191.99182,127.99414,191.99182Z"></path> <path d="M127.99414,80.00061a48,48,0,1,0,48,48A48.05375,48.05375,0,0,0,127.99414,80.00061Zm0,80a32,32,0,1,1,32-32A32.03667,32.03667,0,0,1,127.99414,160.00061Z"></path> </g> </g></svg>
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

export default Persones;
