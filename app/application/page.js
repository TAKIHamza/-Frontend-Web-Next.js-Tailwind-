
import Image from 'next/image';
import IfsanePic from '/public/app.png'
import NavBar from '@/components/navBar';

function Application() {
    return (
        <div
        
       

      
     className="w-full h-full bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-white via-white to-cyan-100">
         <NavBar></NavBar>
          <div  className="w-full h-screen flex flex-col-reverse lg:flex-row justify-center lg:justify-evenly items-center" >


<div>
<p className='text-3xl lg:text-4xl my-3 text-neutral-500 font-bold'>Ifsane App </p>
<p>Il s'agit d'une application  de gestion <br/>des consommations de l'eau potable  . <br/> (Android+AOS) <br/> </p>
<button type="button" className="text-blue-700 my-3 hover:text-white border border-blue-700 hover:bg-slate-300 focus:ring-4 focus:outline-none focus:ring-slate-400 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-purple-400 dark:text-purple-400 dark:hover:text-white dark:hover:bg-purple-500 dark:focus:ring-blue-900">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8 20h3v-5h2v5h3l-4 4-4-4zm11.479-12.908c-.212-3.951-3.473-7.092-7.479-7.092s-7.267 3.141-7.479 7.092c-2.57.463-4.521 2.706-4.521 5.408 0 3.037 2.463 5.5 5.5 5.5h3.5v-2h-3.5c-1.93 0-3.5-1.57-3.5-3.5 0-2.797 2.479-3.833 4.433-3.72-.167-4.218 2.208-6.78 5.567-6.78 3.453 0 5.891 2.797 5.567 6.78 1.745-.046 4.433.751 4.433 3.72 0 1.93-1.57 3.5-3.5 3.5h-3.5v2h3.5c3.037 0 5.5-2.463 5.5-5.5 0-2.702-1.951-4.945-4.521-5.408z"/></svg>  </button>


</div>


<div className='lg:ml-16 lg:pt-8'>
<Image  class=" h-2/3 "
         src={IfsanePic} alt="image description" width={500} height={500}/>
</div>
          </div>
   

        </div>
      );
}

export default Application;