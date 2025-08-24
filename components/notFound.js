import Image from "next/image";
import logo from '../public/notFound.jpg';
function NotFound() {
    return ( 
        <div class="flex items-center justify-center  p-5 mt-12 lg:mt-2 min-w-screen">
         <Image
              class="  w-96  transition-all duration-300 "
              src={logo}
              alt="image description"
              width={500}
              height={500}
            />
        </div> 
     );
}

export default NotFound;