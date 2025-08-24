import NavBar from "@/components/navBar";
import Image from "next/image";
import profilePic from '../public/logoHome.jpg'
import MySection from "@/components/mySection";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <NavBar />
      <div className="bg-gradient-to-tr from-cyan-200 via-white to-white">
        <div className="h-screen w-full flex flex-col-reverse lg:flex-row justify-end  pt-16 lg:pt-1  lg:gap-10 lg:justify-between items-center">
          <div className="mx-16 lg:ml-32 space-y-3  lg:pl-10">
            <p className="text-2xl lg:text-4xl text-center text-cyan-700 font-bold ">
              Association IFSANE 
            </p>
            <p className="text-xl lg:text-base  text-cyan-900 font-bold text-center">
              إفسان هي جمعية غير ربحية مكرسة لتوفير مياه الشرب <br></br>
               النظيفة والآمنة للدواوير  في جماعة  ايت ام البخث<br></br>
            
              </p>
            
          </div>
          <div className=" lg:pt-10 lg:pr-10">
            <Image
              class=" bg-contain  lg:w-auto  transition-all duration-300 rounded-bl-full  cursor-pointer"
              src={profilePic}
              alt="image description"
              width={500}
              height={500}
            />
          </div>
        </div>
        <div className="w-full">
          <svg
            viewBox="0 0 224 12"
            fill="currentColor"
            className="w-full text-white"
            preserveAspectRatio="none"
          >
            <path d="M0,0 C48.8902582,6.27314026 86.2235915,9.40971039 112,9.40971039 C137.776408,9.40971039 175.109742,6.27314026 224,0 L224,12.0441132 L0,12.0441132 L0,0 Z" />
          </svg>
        </div>
      </div>
      <MySection></MySection>
      <Footer></Footer>
    </main>
  );
}
