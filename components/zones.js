import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddZone from './addZone';
import UpdateZone from './updateZone';
import ConfirmModal from './ConfirmModal';
import { toast } from 'sonner';

function truncateText(text, maxLength) {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  }
const Zones = () => {
    const [zones, setZones] = useState([]);
    const [openAdd, setOpenAdd] = useState(false);
    const [openUpdate, setOpenUpdate] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [selectedZone, setSelectedZone] = useState(null);

    useEffect(() => {
        fetchZones();
    }, []);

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
            toast.error('حدث خطأ أثناء تحميل');
        }
    };

    const handleAdd = () => {
        setOpenAdd(true);
    };

    const handleUpdate = (zone) => {
        setSelectedZone(zone);
        setOpenUpdate(true);
    };

    const handleDelete = (zone) => {
        setSelectedZone(zone);
        setOpenDelete(true);
    };

    const handleAddClose = (reload = false) => {
        setOpenAdd(false);
        if (reload) fetchZones();
    };

    const handleUpdateClose = (reload = false) => {
        setOpenUpdate(false);
        setSelectedZone(null);
        if (reload) fetchZones();
    };

    const handleDeleteClose = (reload = false) => {
        setOpenDelete(false);
        setSelectedZone(null);
        if (reload) fetchZones();
    };

    const handleConfirmDelete = async () => {
        try {
            const token = localStorage.getItem('userToken');
            await axios.delete(`http://192.168.43.175:8080/api/zones/${selectedZone.name}`, {
                headers: {
                    Authorization: `Bearer ${token}` 
                }
            });
            toast.success('تم حذف المنطقة بنجاح');
            handleDeleteClose(true);
        } catch (error) {
            toast.error('حدث خطأ أثناء حذف المنطقة');
            console.error('Error deleting zone:', error);
        }
    };

    return (
        <div className="rounded-lg border text-right bg-white shadow-md w-full min-h-screen mx-auto p-4 rtl">
            <h1 className="text-2xl font-bold mb-4">المناطق</h1>
            <button
                className="bg-teal-600 text-white px-4 py-2 rounded mb-4"
                onClick={handleAdd}
            >
                إضافة منطقة
            </button>
            <ul className="list-disc ">
                {zones.map((zone) => (
                    <li key={zone.name} className="mb-2 flex justify-between items-center bg-slate-100 border w-full p-2 rounded-lg">
                        <div className='flex flex-col text-left'>
                            <span className="font-semibold">{truncateText(zone.name, 10)}</span> 
                            <span className="text-sm text-slate-400">{truncateText(zone.description, 25)}</span>
                        </div>
                        <div>
                            
                            <button
                                onClick={() => handleDelete(zone)}
                            >
                                
                                <svg className='w-6' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4 7H20" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M6 7V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V7" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#ff0505" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                            </button>
                            <button
                                className="   ml-2"
                                onClick={() => handleUpdate(zone)}
                            >
                                
                                <svg className='w-6 ' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path opacity="0.15" d="M4 20H8L18 10L14 6L4 16V20Z" fill="#44c1a8"></path> <path d="M18 10L21 7L17 3L14 6M18 10L8 20H4V16L14 6M18 10L14 6" stroke="#44c1a8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
            {openAdd && <AddZone onAdd={handleAddClose} />}
            {openUpdate && selectedZone && <UpdateZone zone={selectedZone} onUpdate={handleUpdateClose} />}
            {openDelete && selectedZone && (
                <ConfirmModal
                    text={`هل أنت متأكد أنك تريد حذف المنطقة؟`}
                    onDelete={handleConfirmDelete}
                    onDismiss={() => handleDeleteClose(false)}
                />
            )}
        </div>
    );
};

export default Zones;
