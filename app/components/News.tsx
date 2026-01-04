import Link from "next/link";
import Image from "next/image";

export default function News(){
    return(
        <section className="flex h-[180vh] w-[100%] bg-[#dee7de] pl-[15%] pr-[15%] pt-[5%] flex flex-col">
            <h2 className="text-6xl text-center mb-[5%]" >Latest News and Events</h2>

            <div className="flex border-2 rounded-2xl h-[20%] w-[100%] mb-[3%] bg-[#d2e9e6] ">
            <Image src="/sylhet.jpeg" width={1980} height={1020}
                alt="Bida investment Summit"
                className="rounded-2xl w-[50%] h-[100%]"
            />

            <div className="p-[2%]">
                <h3 className="text-4xl font-sans mb-[2%]" >Lorem ipsum dolor sit amet consectetur adipisicing elit.</h3>
                <p className="text-2xl mb-[8%]" >Lorem ipsum, dolor sit amet consectetur adipisicing elit. Necessitatibus quas, minima neque quia perferendis quibusdam!</p>
                <Link href=".ggogle.com" target="_blank" className="border-2 pt-[10px] pb-[10px] pl-[30px] pr-[30px] rounded-2xl text-xl">Read More</Link>
            </div>
            </div>

            <div className="flex gap-[3%]">
            <div className="h-[70vh] w-[50%] border-2 rounded-2xl" >
                <Image height={1080} width={1920} alt="Opening ceremony" src="/sylhet.jpeg" className="h-[30vh] rounded-2xl " />
                <div className="p-[5%] ">
                <h3 className="text-4xl mb-[5%] font-bold">Lorem ipsum dolor sit amet consectetur adipisicing.</h3>
                <p className="text-xl text-[#4d4545] mb-[15%] ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde accusamus doloribus repudiandae blanditiis explicabo iste.</p>
                <Link href="google.com" className="pt-[3%] pb-[3%] pr-[5%] pl-[5%] border-2 rounded-4xl text-xl font-bold" > Read more</Link>
                </div>
            </div>
            
            <div className="h-[70vh] w-[50%] border-2 rounded-2xl" >
                <Image height={1080} width={1920} alt="Opening ceremony" src="/sylhet.jpeg" className="h-[30vh] rounded-2xl " />
                <div className="p-[5%] ">
                <h3 className="text-4xl mb-[5%] font-bold">Lorem ipsum dolor sit amet consectetur adipisicing.</h3>
                <p className="text-xl text-[#4d4545] mb-[15%] ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde accusamus doloribus repudiandae blanditiis explicabo iste.</p>
                <Link href="google.com" className="pt-[3%] pb-[3%] pr-[5%] pl-[5%] border-2 rounded-4xl text-xl font-bold" > Read more</Link>
                </div>
            </div>
            </div>
        </section>
    );
}