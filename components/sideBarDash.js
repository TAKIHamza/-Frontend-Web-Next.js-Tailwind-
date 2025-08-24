'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import PayFacture from './PayFacture';
import logo from '../public/logo.png';
import Image from 'next/image';
import PaidFactures from './facturePayee';
import UserProfile from './changePassword';

    function SideBarDash() {
    const router = useRouter();
    const[userName,setUserName] = useState("");
      useEffect(() => {
      
        const name = localStorage.getItem('userName');
       
        const userRole = localStorage.getItem('userRole');
        if (!userRole || userRole !== 'USER') {
            router.push('login');
            
          
        }else {
          
          setUserName(name);}
        
      }, []);
    const [isOpen, setIsOpen] = useState(false);
    const toggleSidebar = () => setIsOpen(!isOpen);
    const [activeComponent, setActiveComponent] = useState('PayFacture');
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
    <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('PayFacture'); setIsOpen(false); }}>
            <span>Payer factures </span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
</svg>
 </li>
        <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('PaidFactures'); setIsOpen(false); }}>
            <span> Factures Payee</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75" />
</svg>
   </li>
   <li className="flex items-center justify-end gap-5 px-4 py-2 hover:bg-gray-700 cursor-pointer" onClick={() => { setActiveComponent('compte'); setIsOpen(false); }}>
            <span> compte</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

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
        
        {activeComponent === 'PayFacture' &&   <PayFacture initialFactureId={null} />}
        {activeComponent === 'PaidFactures' &&   <PaidFactures  />}
        {activeComponent === 'compte' && <div className="rounded-lg border text-right bg-white shadow-md w-full min-h-screen mx-auto p-6"> <UserProfile></UserProfile></div> }
      </div>
      </>
    );
  }
  
export default SideBarDash;