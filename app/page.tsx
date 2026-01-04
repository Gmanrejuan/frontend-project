import Image from "next/image";
import Link from "next/link"
import Introduction from "./components/HeroSection";
import Brief from "./components/Brief";
import News from "./components/News";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="">
      <Introduction></Introduction>
      <Brief></Brief>
      <News></News>
      <Footer></Footer>
      

    </div>
  );
}
