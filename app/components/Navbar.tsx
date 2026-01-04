import Link from "next/link"

export default function Navbar(){
    return(
        <nav className="h-[10vh] w-[80%] bg-black mx-auto rounded-4xl">
          <div className="flex flex-row justify-around items-center px-8 h-full">
            <Link href="/" className="text-white text-2xl hover:text-green-400"> Home </Link>
            <Link href="/blogs" className="text-white text-2xl hover:text-green-400"> Blogs </Link>
           </div>
        </nav>
    );
}