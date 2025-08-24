'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import AddPerson from './addPerson';
import Persones from './persones';
import logo from '../public/logo.png';
import Image from 'next/image';
import Membres from './membres';
import Zones from './zones';
import Users from './users';
import Compteurs from './compteurs';
import Factures from './factures';
import Parameters from './parameters';
import Statistiques from './statistiques';
import FacturesPage from './FacturePDF';


function Sidebar() {
    const router = useRouter();
    const[userName,setUserName] = useState("");
      useEffect(() => {
      
        const name = localStorage.getItem('userName');
       
        const userRole = localStorage.getItem('userRole');
        if (!userRole || userRole !== 'ADMIN') {
            router.push('login');
            
          
        }else {
          
          setUserName(name);}
        
      }, []);
    const [isOpen, setIsOpen] = useState(false);
    const toggleSidebar = () => setIsOpen(!isOpen);
    const [activeComponent, setActiveComponent] = useState('Statistiques');
    const handleLogout = () => {
        // Clear localStorage
        localStorage.clear();
        // Redirect to login page
        router.push('/login');
    };



    if (userName=="") {
        return <div className="flex items-center justify-center h-screen">
        <div className="w-20 h-20 border-l-2 border-[#303d5d] rounded-full animate-spin" />
      </div>
      }

    return (
      <>
      <button onClick={toggleSidebar} className={`text-white bg-transparent p-2 ${isOpen ? 'ml-64' : 'm-2'}  fixed top-0 z-40 md:hidden`}>
        {isOpen ? 
       <svg className='w-5 ' viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="#000000" transform="rotate(270)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="#000000" d="M104.704 685.248a64 64 0 0 0 90.496 0l316.8-316.8 316.8 316.8a64 64 0 0 0 90.496-90.496L557.248 232.704a64 64 0 0 0-90.496 0L104.704 594.752a64 64 0 0 0 0 90.496z"></path></g></svg>
        :
        <svg className='w-5 ' viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="#000000" transform="rotate(90)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="#000000" d="M104.704 685.248a64 64 0 0 0 90.496 0l316.8-316.8 316.8 316.8a64 64 0 0 0 90.496-90.496L557.248 232.704a64 64 0 0 0-90.496 0L104.704 594.752a64 64 0 0 0 0 90.496z"></path></g></svg>
         }
       
      </button>
      <div className={`w-64 h-full overflow-y-visible bg-gray-800 text-white  fixed overflow-hidden transition-transform duration-300 z-30 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:z-0`}>
    <div className="p-4 border-b border-gray-800">
        <div className="flex  justify-center border-b pb-2">
            
            <Image
              class=" w-14 h-14 lg:h-16 lg:w-16 bg-contain bg-white transition-all duration-300 rounded-full cursor-pointer"
              src={logo}
              alt="image description"
              width={500}
              height={500}
            />
        </div>
    </div>
    <ul className="px-4 font-mono    ">
    <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Statistiques'); setIsOpen(false); }}>
            <span> الإحصائيات</span>
            <svg className="w-5 h-5"  viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M0.5 14.5H0V15H0.5V14.5ZM6.5 5.5L6.9 5.2C6.80264 5.07018 6.64833 4.99569 6.48613 5.00019C6.32392 5.00469 6.17399 5.08763 6.08397 5.22265L6.5 5.5ZM9.5 9.5L9.1 9.8C9.19566 9.92754 9.3464 10.0018 9.50581 9.99997C9.66523 9.99811 9.8142 9.92035 9.90687 9.79062L9.5 9.5ZM0 0V14.5H1V0H0ZM0.5 15H15V14H0.5V15ZM2.91603 11.7774L6.91603 5.77735L6.08397 5.22265L2.08397 11.2226L2.91603 11.7774ZM6.1 5.8L9.1 9.8L9.9 9.2L6.9 5.2L6.1 5.8ZM9.90687 9.79062L14.9069 2.79062L14.0931 2.20938L9.09313 9.20938L9.90687 9.79062Z" fill="#ffffff"></path> </g></svg>
        </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('AddPerson'); setIsOpen(false); }}>
            <span>إضافة شخص</span>
            <svg className="w-6 h-6"   viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="Iconly/Curved/Add User"> <g id="Add User"> <path id="Stroke 1" fill-rule="evenodd" clip-rule="evenodd" d="M9.92234 21.8083C6.10834 21.8083 2.85034 21.2313 2.85034 18.9213C2.85034 16.6113 6.08734 14.5103 9.92234 14.5103C13.7363 14.5103 16.9943 16.5913 16.9943 18.9003C16.9943 21.2093 13.7573 21.8083 9.92234 21.8083Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path id="Stroke 3" fill-rule="evenodd" clip-rule="evenodd" d="M9.92231 11.2159C12.4253 11.2159 14.4553 9.1859 14.4553 6.6829C14.4553 4.1789 12.4253 2.1499 9.92231 2.1499C7.41931 2.1499 5.38931 4.1789 5.38931 6.6829C5.38031 9.1769 7.39631 11.2069 9.89031 11.2159H9.92231Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path id="Stroke 5" d="M19.1313 8.12891V12.1389" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path id="Stroke 7" d="M21.1776 10.1338H17.0876" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g> </g> </g></svg>
        </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Persones'); setIsOpen(false); }}>
            <span>المستهلكين</span>
            <svg className="w-7 "  viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M14.9238 7.281C14.9227 8.5394 13.9018 9.55874 12.6435 9.558C11.3851 9.55726 10.3654 8.53673 10.3658 7.27833C10.3662 6.01994 11.3864 5 12.6448 5C13.2495 5.00027 13.8293 5.24073 14.2567 5.6685C14.6841 6.09627 14.924 6.67631 14.9238 7.281Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M14.9968 12.919H10.2968C8.65471 12.9706 7.35028 14.3166 7.35028 15.9595C7.35028 17.6024 8.65471 18.9484 10.2968 19H14.9968C16.6388 18.9484 17.9432 17.6024 17.9432 15.9595C17.9432 14.3166 16.6388 12.9706 14.9968 12.919V12.919Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M20.6878 9.02403C20.6872 9.98653 19.9066 10.7664 18.9441 10.766C17.9816 10.7657 17.2016 9.9852 17.2018 9.0227C17.202 8.06019 17.9823 7.28003 18.9448 7.28003C19.4072 7.28003 19.8507 7.4638 20.1776 7.7909C20.5045 8.11799 20.688 8.56158 20.6878 9.02403V9.02403Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M4.3338 9.02401C4.3338 9.98664 5.11417 10.767 6.0768 10.767C7.03943 10.767 7.8198 9.98664 7.8198 9.02401C7.8198 8.06137 7.03943 7.28101 6.0768 7.28101C5.11417 7.28101 4.3338 8.06137 4.3338 9.02401V9.02401Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M19.4368 12.839C19.0226 12.839 18.6868 13.1748 18.6868 13.589C18.6868 14.0032 19.0226 14.339 19.4368 14.339V12.839ZM20.7438 13.589L20.7593 12.8392C20.7541 12.839 20.749 12.839 20.7438 12.839V13.589ZM20.7438 18.24V18.99C20.749 18.99 20.7541 18.9899 20.7593 18.9898L20.7438 18.24ZM19.4368 17.49C19.0226 17.49 18.6868 17.8258 18.6868 18.24C18.6868 18.6542 19.0226 18.99 19.4368 18.99V17.49ZM5.58477 14.339C5.99899 14.339 6.33477 14.0032 6.33477 13.589C6.33477 13.1748 5.99899 12.839 5.58477 12.839V14.339ZM4.27777 13.589V12.839C4.27259 12.839 4.26741 12.839 4.26222 12.8392L4.27777 13.589ZM4.27777 18.24L4.26222 18.9898C4.26741 18.9899 4.27259 18.99 4.27777 18.99V18.24ZM5.58477 18.99C5.99899 18.99 6.33477 18.6542 6.33477 18.24C6.33477 17.8258 5.99899 17.49 5.58477 17.49V18.99ZM19.4368 14.339H20.7438V12.839H19.4368V14.339ZM20.7282 14.3388C21.5857 14.3566 22.2715 15.0568 22.2715 15.9145H23.7715C23.7715 14.2405 22.4329 12.8739 20.7593 12.8392L20.7282 14.3388ZM22.2715 15.9145C22.2715 16.7722 21.5857 17.4724 20.7282 17.4902L20.7593 18.9898C22.4329 18.9551 23.7715 17.5885 23.7715 15.9145H22.2715ZM20.7438 17.49H19.4368V18.99H20.7438V17.49ZM5.58477 12.839H4.27777V14.339H5.58477V12.839ZM4.26222 12.8392C2.58861 12.8739 1.25 14.2405 1.25 15.9145H2.75C2.75 15.0568 3.43584 14.3566 4.29332 14.3388L4.26222 12.8392ZM1.25 15.9145C1.25 17.5885 2.58861 18.9551 4.26222 18.9898L4.29332 17.4902C3.43584 17.4724 2.75 16.7722 2.75 15.9145H1.25ZM4.27777 18.99H5.58477V17.49H4.27777V18.99Z" fill="#ffffff"></path> </g></svg>
        </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Utilisateurs'); setIsOpen(false); }}>
            <span>المستخدمين</span>
            <svg className="w-6 "  fill="#ffffff" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g opacity="0.2"> <circle cx="88.00033" cy="108" r="52"></circle> </g> <g> <path d="M121.19867,157.94751a59.99991,59.99991,0,1,0-66.39655,0A96.21476,96.21476,0,0,0,9.45459,192.791a8.0001,8.0001,0,1,0,13.083,9.21093,80.01734,80.01734,0,0,1,130.92187-.00488,8,8,0,1,0,13.082-9.21191A96.2154,96.2154,0,0,0,121.19867,157.94751ZM44.00049,108a44,44,0,1,1,44,44A44.04978,44.04978,0,0,1,44.00049,108Z"></path> <path d="M248.06348,192.78516a96.21391,96.21391,0,0,0-45.3432-34.83765A60.00068,60.00068,0,0,0,153.24609,50.23584a8.00011,8.00011,0,0,0,4.333,15.40234A44.00588,44.00588,0,1,1,169.522,152a8,8,0,0,0,0,16,80.16839,80.16839,0,0,1,65.45948,33.99707,8,8,0,0,0,13.082-9.21191Z"></path> </g> </g></svg>
        </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Membres'); setIsOpen(false); }}>
            <span>الأعضاء</span>
            <svg className="w-6 " viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M19 14C21.2091 14 23 16 23 17.5C23 18.3284 22.3284 19 21.5 19H21M17 11C18.6569 11 20 9.65685 20 8C20 6.34315 18.6569 5 17 5M5 14C2.79086 14 1 16 1 17.5C1 18.3284 1.67157 19 2.5 19H3M7 11C5.34315 11 4 9.65685 4 8C4 6.34315 5.34315 5 7 5M16.5 19H7.5C6.67157 19 6 18.3284 6 17.5C6 15 9 14 12 14C15 14 18 15 18 17.5C18 18.3284 17.3284 19 16.5 19ZM15 8C15 9.65685 13.6569 11 12 11C10.3431 11 9 9.65685 9 8C9 6.34315 10.3431 5 12 5C13.6569 5 15 6.34315 15 8Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
        </li>
       
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Compteurs'); setIsOpen(false); }}>
            <span>العدادات </span>
            <svg className="w-6 " viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="Environment / Water_Drop"> <path id="Vector" d="M16.0001 13.3848C16.0001 14.6088 15.526 15.7828 14.6821 16.6483C14.203 17.1397 13.6269 17.5091 13 17.7364M19 13.6923C19 7.11538 12 2 12 2C12 2 5 7.11538 5 13.6923C5 15.6304 5.7375 17.4893 7.05025 18.8598C8.36301 20.2302 10.1436 20.9994 12.0001 20.9994C13.8566 20.9994 15.637 20.2298 16.9497 18.8594C18.2625 17.4889 19 15.6304 19 13.6923Z" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g> </g></svg>
           
        </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Factures'); setIsOpen(false); }}>
            <span>الفواتير </span>
           
            <svg className="w-5 " fill="#ffffff" viewBox="0 0 16.00 16.00" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff" stroke-width="0.00016"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M5.44 7.47h5.26v1.25H5.44zm0 2.36h5.26v1.25H5.44zm0-4.76h5.26v1.25H5.44z"></path><path d="M11.34 1 9.64.28 8.08 1 6.41.28 4.84 1 2.46 0v16l2.38-1 1.57.69L8.08 15l1.56.69 1.7-.69 2.2 1V0zm.94 13.11-.92-.41-1.69.69-1.57-.72-1.68.69-1.55-.69-1.15.47V1.86l1.15.47 1.55-.69 1.68.69 1.57-.69 1.69.69.92-.41z"></path></g></svg>
        </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('Zones'); setIsOpen(false); }}>
            <span>المناطق </span>
            <svg className="w-5 " viewBox="0 0 48.001 48.001" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path id="area" d="M189,471a5.005,5.005,0,0,1-5-5V428a5.006,5.006,0,0,1,5-5h38a5.006,5.006,0,0,1,5,5v38a5.005,5.005,0,0,1-5,5Zm27-2h11a3,3,0,0,0,3-3V455H216Zm-15,0h14V455H201Zm-15-3a3,3,0,0,0,3,3h11V455H186Zm30-12h14V440H216Zm-4.293,0H215v-3.292Zm-4,0H211l-.353-.353,4-4L215,450v-3.293Zm-4,0H207l-.354-.353,8-8L215,446v-3.293ZM201,454h2l-.353-.353,12-12L215,442v-2h-.29a6.88,6.88,0,0,0,.219-1H215V425H201v14h.071a7.047,7.047,0,0,0,.219,1H201v3.292l1.271-1.27a7.068,7.068,0,0,0,.635.779l-1.552,1.553L201,444v3.293l3.331-3.331a6.88,6.88,0,0,0,.932.482l-3.91,3.91L201,448v3.292l6.073-6.073-.848-2.545a5,5,0,1,1,3.55,0L208,448l-.573-1.72-6.073,6.073L201,452Zm-15,0h14V440H186Zm19-16a3,3,0,1,0,3-3A3,3,0,0,0,205,438Zm11,1h14V428a3,3,0,0,0-3-3H216Zm-30-11v11h14V425H189A3,3,0,0,0,186,428Z" transform="translate(-184 -423)" fill="#ffffff"></path> </g></svg>
           
        </li>
        
        <li className=" hover:bg-gray-700 cursor-pointer px-4 py-2" onClick={() => { setActiveComponent('Settings'); setIsOpen(false); }}>
            <div className="flex items-center justify-end gap-5 ">
                <span>الإعدادات</span>
                <svg className="w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#ffffff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M2 12.8799V11.1199C2 10.0799 2.85 9.21994 3.9 9.21994C5.71 9.21994 6.45 7.93994 5.54 6.36994C5.02 5.46994 5.33 4.29994 6.24 3.77994L7.97 2.78994C8.76 2.31994 9.78 2.59994 10.25 3.38994L10.36 3.57994C11.26 5.14994 12.74 5.14994 13.65 3.57994L13.76 3.38994C14.23 2.59994 15.25 2.31994 16.04 2.78994L17.77 3.77994C18.68 4.29994 18.99 5.46994 18.47 6.36994C17.56 7.93994 18.3 9.21994 20.11 9.21994C21.15 9.21994 22.01 10.0699 22.01 11.1199V12.8799C22.01 13.9199 21.16 14.7799 20.11 14.7799C18.3 14.7799 17.56 16.0599 18.47 17.6299C18.99 18.5399 18.68 19.6999 17.77 20.2199L16.04 21.2099C15.25 21.6799 14.23 21.3999 13.76 20.6099L13.65 20.4199C12.75 18.8499 11.27 18.8499 10.36 20.4199L10.25 20.6099C9.78 21.3999 8.76 21.6799 7.97 21.2099L6.24 20.2199C5.33 19.6999 5.02 18.5299 5.54 17.6299C6.45 16.0599 5.71 14.7799 3.9 14.7799C2.85 14.7799 2 13.9199 2 12.8799Z" stroke="#ffffff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </div>
        </li>

        <li className=" hover:bg-gray-700 cursor-pointer px-4 py-2" onClick={() => { setActiveComponent('FacturesPage'); setIsOpen(false); }}>
            <div className="flex items-center justify-end gap-5 ">
                <span>تحميل </span>
                <svg className="w-6"  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>

            </div>
        </li>
        

        <li className=" hover:bg-gray-700 cursor-pointer px-4 py-2 mt-5" onClick={() => { handleLogout(); }}>
            <div className="flex items-center justify-end gap-5">
                <span>Logout</span>
                <svg className="w-8 h-8" /* SVG code for logout icon */></svg>
            </div>
        </li>
       
    </ul>
</div>

      
      <div className={`md:ml-64 min-h-screen flex-1 p-4  lg:pt-3 bg-gray-100 shadow-lg transition-margin duration-300 ${isOpen ? 'md:ml-64' : 'ml-0'}`}>
        {activeComponent === 'Statistiques' && <Statistiques></Statistiques>}
        {activeComponent === 'AddPerson' && <AddPerson />}
        {activeComponent === 'Persones' && <Persones />}
        {activeComponent === 'Membres' && <Membres />}
        {activeComponent === 'Utilisateurs' && <Users />}
        {activeComponent === 'Compteurs' && <Compteurs />}
        {activeComponent === 'Zones' &&   <Zones />}
        {activeComponent === 'Factures' &&   <Factures />}
        {activeComponent === 'Settings' && <Parameters></Parameters>}
        {activeComponent === 'FacturesPage' &&   <FacturesPage />}
      </div>
      </>
    );
  }
  
  export default Sidebar;