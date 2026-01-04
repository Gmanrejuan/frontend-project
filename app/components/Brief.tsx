import Image from "next/image";
import Link from "next/link";

export default function Brief(){
    return(
        <section className="flex h-[100vh] w-[100%] bg-[#58b058]">
            <Image 
                src="/sylhet.jpeg" 
                width={1920} 
                height={1080}
                className="w-[40%] h-[100%] object-contain m-[5%] " 
                alt="Sylhet landscape"
            />      

            <div className="bg-[#D9F5DE] w-[50%] h-[100%] p-[100px] flex flex-col justify-around" >
            <h2 className="text-[#273337] text-4xl font-bold ">Sylhet</h2>
            <h3 className="text-6xl " >Lorem ipsum dolor sit amet.</h3>
            <span className="bg-amber-950 -50 w-[20%] h-[1%] rounded "></span>
            <p className="text-xl " >Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rerum eum tempora accusamus dolores minus aliquam, laborum aperiam at illo. Nisi debitis id in minima exercitationem deleniti veniam, laboriosam molestiae reprehenderit ad magnam veritatis velit nulla modi architecto excepturi cupiditate quia iusto autem sapiente tempora! Inventore pariatur quasi sit quisquam sequi!</p>
            <Link
                href="https://google.com"
                target="_self"
                className="inline-block border-2 border-black rounded-3xl px-5 py-3 text-2xl text-center"
            >
                Visit Our Heart, Sylhet
            </Link>

            </div>
        </section>
    );
}