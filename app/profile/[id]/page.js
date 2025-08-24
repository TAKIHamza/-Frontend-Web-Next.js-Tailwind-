"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";
import axios from 'axios';
import { toast } from 'sonner';
import AddCompteur from '@/components/addCompteur';
import UpdateCompteur from '@/components/updateCompteur';

function truncateText(text, maxLength) {
  return text.length > maxLength ? `${text.substring(0, maxLength)}` : text;
}
const Profile = ({ params }) => {
  const router = useRouter();
  const { id } = params;
  const [person, setPerson] = useState(null);
  const [compteurs, setCompteurs] = useState([]);
  const [factures, setFactures] = useState([]);
  const [selectedCompteur, setSelectedCompteur] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  useEffect(() => {
    if (id) {
      fetchPerson();
      fetchCompteurs();
    }
  }, [id]);

  const fetchPerson = async () => {
    try {
      const token = localStorage.getItem('userToken');
      const response = await axios.get(`http://192.168.234.163:8080/api/personnes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setPerson(response.data);
    } catch (error) {
      console.error('Error fetching person', error);
      toast.error('Error fetching person');
    }
  };

  const fetchCompteurs = async () => {
    try {
      const token = localStorage.getItem('userToken');
      const response = await axios.get(`http://192.168.234.163:8080/api/compteurs/personne/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (response.data && response.data.length > 0) {
      
        setSelectedCompteur(response.data[0]);
        fetchFactures(response.data[0].id);
      }
      setCompteurs(response.data);
     
    } catch (error) {
      console.error('Error fetching compteurs', error);
      toast.error('Error fetching compteurs');
    }
  };

  const fetchFactures = async (compteurId) => {
    try {
      const token = localStorage.getItem('userToken');
      const response = await axios.get(`http://192.168.234.163:8080/api/factures/compteur/${compteurId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setFactures(response.data);
    } catch (error) {
      console.error('Error fetching consommations', error);
      toast.error('Error fetching consommations');
    }
  };
  const openModal = () => {
    
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };
  const openUpdateModal = (compteur) => {
    setSelectedCompteur(compteur);
    setShowUpdateModal(true);
  };

  const closeUpdateModal = () => {
    setShowUpdateModal(false);
  };
  if (!person) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-20 h-20 border-l-2 border-[#303d5d] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white  " >
      <div className="container mx-auto p-2 px-2  " >
        <div className='bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-teal-500 via-green-200 to-sky-300 p-4  rounded-t-3xl rounded-b-sm'>
        <div className="flex  flex-col md:flex-row justify-center md:justify-between ">
        <svg className=' w-6 md:w-7 top-2   cursor-pointer  ' onClick={()=>{router.back(); }} viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="#8b8989" stroke="#8b8989"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="#000000" d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"></path><path fill="#000000" d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"></path></g></svg>
         
          <div className='text-center'>
            <p className="text-xl font-bold text-slate-800 mb-1">{person.nom} {person.prenom}</p>
            <p className="text-sm text-slate-600">{person.adresse}</p>

          </div>

          <button onClick={()=>openModal()} className='bg-slate-700 w-full mt-3 h-10 md:w-24   rounded-full text-sm lg:text-base  text-slate-100 '>
          إضافة عداد
          </button>

        </div>

        <div className='overflow-x-auto w-full '>
          
        <ul className='flex flex-row gap-4  md:justify-center  border-t mt-5 pt-4   border-emerald-300 px-2'>
          {compteurs ?compteurs.map(compteur => (
            <li key={compteur.id} className={` flex flex-row gap-4 p-1  border rounded-full  min-w-fit  ${selectedCompteur.id === compteur.id ? 'bg-cyan-100' : 'bg-white'}`}>
             
              <button onClick={() => {setSelectedCompteur(compteur); fetchFactures(compteur.id)}} className=' text-left text-sm font-semibold px-2 '>
              <span>ID: {compteur.id}</span> 
                  <span > || NS: {compteur.numeroSerie}</span> 
                  <span> || Zone: {compteur.zone.name}</span>
              </button>
              <button onClick={()=> openUpdateModal(compteur)}>
              <svg className='w-6' fill="#000000" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g opacity="0.2"> <path d="M127.99414,55.99231c-80,0-112,72.00781-112,72.00781s32,71.99219,112,71.99219,112-71.99219,112-71.99219S207.99414,55.99231,127.99414,55.99231Zm0,112.0083a40,40,0,1,1,40-40A40.0001,40.0001,0,0,1,127.99414,168.00061Z"></path> </g> <g> <path d="M247.30469,124.75061c-.35157-.79-8.81934-19.57617-27.65332-38.41113-25.084-25.08692-56.7793-38.34766-91.65723-38.34766S61.4209,61.25256,36.33691,86.33948c-18.834,18.835-27.30175,37.62109-27.65332,38.41113a8.00282,8.00282,0,0,0,0,6.49805c.35157.791,8.82032,19.57226,27.6543,38.40429,25.084,25.08106,56.77832,38.33887,91.65625,38.33887S194.56641,194.734,219.65039,169.653c18.834-18.832,27.30273-37.61328,27.6543-38.40429A8.00282,8.00282,0,0,0,247.30469,124.75061ZM127.99414,191.99182c-30.78027,0-57.67383-11.18555-79.93457-33.24609a133.46132,133.46132,0,0,1-23.11328-30.7461,133.4854,133.4854,0,0,1,23.11328-30.7539C70.32031,75.1803,97.21484,63.99182,127.99414,63.99182S185.668,75.1803,207.92871,97.24573A133.46356,133.46356,0,0,1,231.043,128.00061C223.83008,141.4508,192.42578,191.99182,127.99414,191.99182Z"></path> <path d="M127.99414,80.00061a48,48,0,1,0,48,48A48.05375,48.05375,0,0,0,127.99414,80.00061Zm0,80a32,32,0,1,1,32-32A32.03667,32.03667,0,0,1,127.99414,160.00061Z"></path> </g> </g></svg>
              </button>
            </li>
          )): <center className=' font-semibold text-slate-500'>لا يوجد عداد</center>}
        </ul>
        </div>
        </div>
        {showModal &&  (
        <AddCompteur
          Id={id}
          closeModal={closeModal}
          fetchCompteurs={fetchCompteurs}
        />
      )}
      {showUpdateModal && (
          <UpdateCompteur
            compteur={selectedCompteur}
            closeModal={closeUpdateModal}
            fetchCompteurs={fetchCompteurs}
          />
        )}
        {selectedCompteur ?(
          <div className='grid grid-flow-row md:grid-cols-4 md:gap-4 p-4 mt-10'>
            
              {factures.length>0&&
              factures.map(facture => (
                <div key={facture.consommation.id} className={` border  shadow-md  rounded-2xl  ${facture.estPayee == 1 ? 'bg-emerald-400 text-slate-700' : 'bg-red-400'}`} >
                  <div className="border-t border-slate-500 rounded-2xl" >  
                  <p className=' text-center px-2 py-1 font-bold'> T{facture.consommation.trimestre} /{facture.consommation.annee}</p>
                 
                  </div>
                 <div className="text-cyan-900 text-right p-2 border-b  bg-white rounded-lg">  
                  <p className=' flex justify-between px-2 py-1 font-bold'> {facture.consommation.trimestre}<strong className='text-gray-500'>: ربع</strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {facture.consommation.annee}<strong className='text-gray-500'>: السنة</strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {facture.consommation.valeurCompteur}<strong className='text-gray-500'>: قيمة العداد</strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {facture.consommation.quantite}<strong className='text-gray-500'>: الكمية المستهلكة</strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'><strong className='text-gray-500'>ID : </strong> {facture.consommation.id}</p>
                  <hr className={`h-1 border  shadow-md  rounded-2xl  ${facture.estPayee == 1 ? 'bg-emerald-500' : 'bg-red-300'}`}></hr>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {facture.montant}<strong className='text-gray-500'>: المبلغ </strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {truncateText(facture.dateEmission,10)}<strong className='text-gray-500'>: تاريخ الإنشاء </strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {truncateText(facture.dateLimitePaiement,10)}<strong className='text-gray-500'>: تاريخ الاخير للدفع </strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'> {truncateText(facture.datePaiement,10)}<strong className='text-gray-500'>:  تاريخ الدفع </strong></p>
                  <p className=' flex justify-between px-2 py-1 font-bold'><strong className='text-gray-500'>ID : </strong> {facture.id}</p>
                  </div>
                  
                </div>
              ))}
            
            </div>
          
          
        ):
        <center className='mt-28 font-semibold text-slate-500'>لا يوجد </center>
        }
         {factures.length==0&&
         <center className='mt-28 font-semibold text-slate-500'>لا يوجد استهلاك</center>}
      </div>
    </div>
  );
};

export default Profile;
