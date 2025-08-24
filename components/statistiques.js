import { useEffect, useState } from 'react';
import BarChart from './BarChart';
import StatCard from './StatCard';

const Statistiques = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentView, setCurrentView] = useState(0);

  useEffect(() => {
    // Fonction pour récupérer les statistiques
    const fetchStats = async () => {
      const token = localStorage.getItem('userToken'); // Récupération du token depuis localStorage
      if (!token) {
        setError('Token non trouvé');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('http://192.168.43.175:8080/api/consommations/statistics', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données');
        }

        const data = await response.json();
        setStats(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []); // Le tableau vide [] assure que l'effet s'exécute uniquement après le montage du composant

  if (loading) {
    return <div class="flex items-center justify-center  p-5 min-h-screen min-w-screen">

    <div className="flex space-x-2 animate-pulse">
        <div class="w-3 h-3 bg-gray-500 rounded-full"></div>
        <div class="w-3 h-3 bg-gray-500 rounded-full"></div>
        <div class="w-3 h-3 bg-gray-500 rounded-full"></div>
    </div>
    
    </div>;
  }

  if (error) {
    return <p>Erreur: {error}</p>;
  }

  const handleViewChange = (viewIndex) => {
    setCurrentView(viewIndex);
  };

  const formatTableData = () => {
    const zones = new Set([
      ...stats.countNonPayeeFacturesByZoneGrouped.map(item => item[0]),
      ...stats.countPayeeFacturesByZoneGrouped.map(item => item[0]),
    ]);

    return Array.from(zones).map(zone => {
      const nonPayee = stats.countNonPayeeFacturesByZoneGrouped.find(item => item[0] === zone) || [zone, 0];
      const payee = stats.countPayeeFacturesByZoneGrouped.find(item => item[0] === zone) || [zone, 0];
      const nonPayeeAmount = stats.sumNonPayeeFacturesByZoneGrouped.find(item => item[0] === zone) || [zone, 0];
      const payeeAmount = stats.sumPayeeFacturesByZoneGrouped.find(item => item[0] === zone) || [zone, 0];
      
      return {
        zone,
        nonPayee: nonPayee[1],
        payee: payee[1],
        nonPayeeAmount: nonPayeeAmount[1],
        payeeAmount: payeeAmount[1],
      };
    });
  };

  const tableData = formatTableData();

  return (
    <div className='rounded-lg border bg-white shadow-md w-full min-h-screen mx-auto p-6'>
      <div className='flex space-x-4 mb-4 justify-center'>
        <button
          onClick={() => handleViewChange(0)}
          className={`px-4 py-2 ${currentView === 0 ? 'border-b-2 border-teal-700' : 'text-gray-700'}`}
        >
          الكمية المستهلكة
        </button>
        <button
          onClick={() => handleViewChange(1)}
          className={`px-4 py-2 ${currentView === 1 ? 'border-b-2 border-teal-700' : 'text-gray-700'}`}
        >
          المبلغ الإجمالي
        </button>
        
      </div>
      {stats ? (
        <div>
          {currentView === 0 && <BarChart data={stats.sumQuantiteByAnneeAndTrimestre} />}
          {currentView === 1 && <BarChart data={stats.sumFactures} />}
          
          <div className='grid grid-cols-1 lg:grid-cols-3 mt-3 py-3 border-t-2   gap-2'>
            <StatCard
              title="عدد المستهلكين"
              value={stats.consommateurs}
              icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>}
            />
            
            <StatCard
              title="الفواتير المدفوعة"
              value={stats.countPayeeFactures}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              }
            />
            <StatCard
              title="الفواتير غير المدفوعة"
              value={stats.countNonPayeeFactures}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              }
            />
            <StatCard
              title="عدد العدادات"
              value={stats.compteurs}
              icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077 1.41-.513m14.095-5.13 1.41-.513M5.106 17.785l1.15-.964m11.49-9.642 1.149-.964M7.501 19.795l.75-1.3m7.5-12.99.75-1.3m-6.063 16.658.26-1.477m2.605-14.772.26-1.477m0 17.726-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205 12 12m6.894 5.785-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" />
              </svg>}
            />
            <StatCard
              title="المبلغ المدفوع "
              value={!stats.sumPayeeFactures ? 0 : stats.sumPayeeFactures}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              }
            />
            <StatCard
              title="المبلغ المتبقي "
              value={stats.sumNonPayeeFactures}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              }
            />
          </div>
          <div className='min-h-svh overflow-x-auto'>
          <h1 className='text-right my-3 text-xl text-teal-700 font-semibold'> : تفاصيل الفواتير حسب المنطقة</h1>
          <table className='w-full  mt-4'>
              <thead>
                <tr>
                  
                  
                <th className='border px-4 py-2'>المبلغ المتبقي</th>
                  <th className='border px-4 py-2'>عدد الفواتير غير المدفوعة</th>
                  <th className='border px-4 py-2'>المبلغ المدفوع</th>
                  <th className='border px-4 py-2'>عدد الفواتير المدفوعة</th>
                  <th className='border px-4 py-2'>المنطقة</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <tr key={index}>
                  
                    <td className='border px-4 py-2'>{row.nonPayeeAmount}</td>
                    <td className='border px-4 py-2'>{row.nonPayee}</td>
                    <td className='border px-4 py-2'>{row.payeeAmount}</td>
                    <td className='border px-4 py-2'>{row.payee}</td>
                    <td className='border px-4 py-2'>{row.zone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
        </div>
      ) : (
        <p>Aucune statistique disponible</p>
      )}
    </div>
  );
};

export default Statistiques;
