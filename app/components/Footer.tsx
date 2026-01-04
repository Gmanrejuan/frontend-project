import Link
 from "next/link";
export default function Footer(){
    return(
      <footer className="h-[70vh] w-[100%] bg-[#103910] p-[5%] ">
        <div className="flex ">
          <div className="w-[40%] pr-[5%] ">
            <h3 className="text-2xl font-bold text-white mb-[8%] ">Links</h3>
            <p className="text-xl font-normal text-[#bfb9b9] mb-[15%] ">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae, temporibus.</p>
            <h3 className="text-2xl font-bold text-white mb-[8%]">Visitor count</h3>
            <p className="text-3xl font-bold text-[#4dd934] mb-[8%]">1,745</p>
          </div>
          <div className="w-[40%] pr-[5%]">
            <h3 className="text-2xl font-bold text-white mb-[8%]">Contact</h3>
            <p className="text-xl font-normal text-[#bfb9b9] mb-[15%] ">
              Address : <span className="text-xl font-bold text-[#4dd934] ">consectetur adipisicing elit. consectetur adipisicing elit. Beatae, temporibus</span>
            </p>
            <p className="text-xl font-normal text-[#bfb9b9] mb-[1%] ">Email: <span className="text-xl font-bold text-[#4dd934]">Lorem ipsum dolor sit.</span></p>
            <p className="text-xl font-normal text-[#bfb9b9] mb-[1%] ">Phone: <span className="text-xl font-bold text-[#4dd934]">524524523234523.</span></p>
          </div>
          <div className="w-[20%] ">
            <h3 className="text-2xl font-bold text-white mb-[18%]">Bida</h3>
            <Link href="google.com" className="text-4xl p-[20px] rounded-4xl bg-white mr-[5%]"> F </Link>
            <Link href="google.com" className="text-4xl p-[20px] rounded-4xl bg-white mr-[5%] "> W </Link>
            <Link href="google.com" className="text-4xl p-[20px] rounded-4xl bg-white mr-[5%]"> M </Link>
          </div>
        </div>
        <div className="w-[100%] h-[2%] bg-[gray] mb-[2%] "></div>
        <p className="text-xl font-normal text-[#bfb9b9] text-center">Copyright ©2026 Bangladesh Investment Development Authority. All rights reserved.</p>
        <p className="text-xl font-bold text-[#bfb9b9] text-center">Powered by: <span className="text-xl text-[#bfb9b9] text-center">Astha IT</span></p>
      </footer>
    );
}