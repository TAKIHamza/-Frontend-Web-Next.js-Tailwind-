import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const UserProfile = () => {
    const [userInfo, setUserInfo] = useState({
        id: '',
        userName: '',
        email: '',
        zone: '',
        userRole: ''
    });
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    useEffect(() => {
        const id = localStorage.getItem('id');
        const userName = localStorage.getItem('userName');
        const email = localStorage.getItem('email');
        const zone = localStorage.getItem('zone');
        const userRole = localStorage.getItem('userRole');

        setUserInfo({
            id,
            userName,
            email,
            zone,
            userRole
        });
    }, []);

    const handleChangePassword = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('userToken');
        
        if (!token) {
            toast.error('Le jeton est introuvable, veuillez vous connecter à nouveau.');
            return;
        }

        if (!userInfo.id) {
            toast.error("L'identifiant utilisateur est introuvable, veuillez vous connecter à nouveau.");
            return;
        }

        try {
            await axios.put(
                `http://192.168.43.175:8080/api/utilisateurs/${userInfo.id}/update-password`,
                {
                    oldPassword,
                    newPassword
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            toast.success('Le mot de passe a été mis à jour avec succès.');
            setOldPassword('');
            setNewPassword('');
        } catch (error) {
            toast.error("Échec de la mise à jour du mot de passe. Veuillez réessayer.");
        }
    };

    return (
        <div className="w-full text-left">
            <div className="mb-6 border-b py-4">
                <p><strong className='text-teal-800'>Identifiant :</strong> {userInfo.id}</p>
                <p><strong className='text-teal-800'>Nom  :</strong> {userInfo.userName}</p>
                <p><strong className='text-teal-800'>Email :</strong> {userInfo.email}</p>
                <p><strong className='text-teal-800'>Zone :</strong> {userInfo.zone}</p>
                <p><strong className='text-teal-800'>Rôle  :</strong> {userInfo.userRole}</p>
            </div>
            <h2 className="text-xl font-bold text-center text-teal-800 mb-4">Changer le mot de passe</h2>
            <form onSubmit={handleChangePassword}>
                <div className="mb-4">
                    <label htmlFor="oldPassword" className="block text-gray-700">Ancien mot de passe :</label>
                    <input 
                        type="password" 
                        id="oldPassword" 
                        className="mt-1 p-2 w-full border border-teal-400  rounded-md"
                        value={oldPassword} 
                        onChange={(e) => setOldPassword(e.target.value)} 
                        required 
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="newPassword" className="block text-gray-700">Nouveau mot de passe :</label>
                    <input 
                        type="password" 
                        id="newPassword" 
                        className="mt-1 p-2 w-full border border-teal-400 rounded-md"
                        value={newPassword} 
                        onChange={(e) => setNewPassword(e.target.value)} 
                        required 
                    />
                </div>
                <div className="text-center ">
                <button type="submit" className="w-full lg:w-2/4  bg-teal-600 text-white p-2 rounded-md hover:bg-teal-700">Changer le mot de passe</button>
                </div>
            </form>
        </div>
    );
};

export default UserProfile;
