import React, { useState, useEffect } from 'react';
import axios from 'axios';

function truncateText(text, maxLength) {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
}

function Modal({ show, onClose, facture }) {
  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center py-5  justify-center  bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg  w-5/6 md:w-4/5 lg:w-2/4 max-h-full overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4 text-center text-teal-800">تفاصيل الفاتورة</h2>
        {facture && (
          <div>
            <p><strong>ID:</strong> {facture.id}</p>
            <p><strong>المبلغ:</strong> {facture.montant}</p>
            <p><strong>تاريخ الإصدار:</strong> {new Date(facture.dateEmission).toLocaleDateString()}</p>
            <p><strong>الموعد الأخير للدفع:</strong> {new Date(facture.dateLimitePaiement).toLocaleDateString()}</p>
            <p><strong>تاريخ الدفع:</strong> {new Date(facture.datePaiement).toLocaleDateString()}</p>
            <p><strong className='text-neutral-700'>مدفوعة:</strong> {facture.estPayee ? 'نعم' : 'لا'}</p>
            <h3 className="mt-4 text-xl font-semibold text-teal-800 border-t ">الاستهلاك</h3>
            <p><strong>الربع:</strong> {facture.consommation.trimestre}</p>
            <p><strong>السنة:</strong> {facture.consommation.annee}</p>
            <p><strong>الكمية:</strong> {facture.consommation.quantite}</p>
            <p><strong>قيمة العداد:</strong> {facture.consommation.valeurCompteur}</p>
            <h3 className="mt-4 text-xl font-semibold text-teal-800 border-t">العداد</h3>
            <p><strong>رقم السلسلة:</strong> {facture.consommation.compteur.numeroSerie}</p>
            <p><strong>تاريخ التركيب:</strong> {new Date(facture.consommation.compteur.dateInstallation).toLocaleDateString()}</p>
            <p><strong>القراءة الأخيرة:</strong> {facture.consommation.compteur.dernierReleve}</p>
            <h3 className="mt-4 text-xl font-semibold text-teal-800 border-t">الشخص</h3>
            <p> {facture.consommation.compteur.personne.cni} <strong> : رقم الهوية</strong></p>
            <p> {facture.consommation.compteur.personne.nom}<strong> : الاسم</strong></p>
            <p>{facture.consommation.compteur.personne.prenom}<strong> : اللقب</strong> </p>
            <p> {truncateText(facture.consommation.compteur.personne.adresse, 50)}<strong>: العنوان</strong></p>
            <p> {facture.consommation.compteur.personne.telephone}<strong>: رقم الهاتف</strong></p>
            <h3 className="mt-4 text-xl font-semibold text-teal-800 border-t">المنطقة</h3>
            <p> {facture.consommation.compteur.zone.name}<strong>: الاسم</strong></p>
            <p> {truncateText(facture.consommation.compteur.zone.description, 50)}<strong>: الوصف</strong></p>
          </div>
        )}
        <button
          onClick={onClose}
          className="mt-8 px-4 py-2 bg-teal-800 text-white rounded hover:bg-teal-700 "
        >
          إغلاق
        </button>
      </div>
    </div>
  );
}

function Factures() {
  const [factures, setFactures] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedFacture, setSelectedFacture] = useState(null);

  useEffect(() => {
    const fetchFactures = async () => {
      try {
        const token = localStorage.getItem('userToken');
        const response = await axios.get('http://192.168.234.163:8080/api/factures', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setFactures(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching factures', error);
        setError('حدث خطأ أثناء جلب الفواتير');
        setLoading(false);
      }
    };

    fetchFactures();
  }, []);

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  const handleOpenModal = (facture) => {
    setSelectedFacture(facture);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedFacture(null);
  };

  const filteredFactures = factures.filter(facture =>
    facture.id.toString().startsWith(search) ||
    facture.consommation.trimestre.toString().includes(search)
  );

  // if (loading) {
  //   return <div>جاري التحميل...</div>;
  // }

  // if (error) {
  //   return <div>{error}</div>;
  // }

  return (
    <div className="rounded-lg border text-right bg-white shadow-md w-full min-h-screen mx-auto p-6">
      <div className='flex flex-grow justify-between'>
        <input
          type="text"
          placeholder="البحث حسب ID أو المبلغ"
          value={search}
          onChange={handleSearchChange}
          className="mb-4 p-2 border rounded border-cyan-600 w-full md:w-80"
        />
        <h3 className="text-lg text-gray-800 md:text-2xl font-semibold ml-2 mt-3 md:mb-4">الفواتير</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="table-auto w-full">
          <thead>
            <tr className="bg-blue-100 text-sm text-center text-slate-800">
              <th className="px-4 py-2 w-16">ID</th>
              <th className="px-4 py-2 w-32">ربع</th>
              <th className="px-4 py-2 w-32">المبلغ</th>
              <th className="px-4 py-2 w-32">تاريخ الإصدار</th>
              <th className="px-4 py-2 w-32">الموعد الأخير للدفع</th>
              <th className="px-4 py-2 w-32">تاريخ الدفع</th>
              <th className="px-4 py-2 w-20"></th>
            </tr>
          </thead>
          <tbody>
            {filteredFactures.map(facture => (
              <tr key={facture.id} className="border-b text-sm text-center font-medium">
                <td className="px-4 py-2">{truncateText(facture.id.toString(), 15)}</td>
                <td className="px-4 py-2">{truncateText(`${facture.consommation.trimestre} || ${facture.consommation.annee}`, 15)}</td>
                <td className="px-4 py-2">{truncateText(facture.montant.toString(), 10)}</td>
                <td className="px-4 py-2">{new Date(facture.dateEmission).toLocaleDateString()}</td>
                <td className="px-4 py-2">{new Date(facture.dateLimitePaiement).toLocaleDateString()}</td>
                <td className="px-4 py-2">{facture.datePaiement==facture.dateEmission? <span>---</span> : new Date(facture.datePaiement).toLocaleDateString()}</td>
                <td className="px-4 py-2 flex flex-row justify-around">
                  <button className={` text-xl my-auto  font-bold ${facture.estPayee ? 'text-emerald-600' : 'text-red-600'}`}  onClick={() => handleOpenModal(facture)}>
                    :::::::
                  </button>
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal show={showModal} onClose={handleCloseModal} facture={selectedFacture} />
    </div>
  );
}

export default Factures;
