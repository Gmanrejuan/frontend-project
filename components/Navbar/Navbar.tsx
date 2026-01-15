import Image from "next/image";
import TopNavbar from "./TopNavbar";
import { BottomNavbar } from "./BottomNavbar";

export default function Navbar() {
  return (
    <nav className="">
        <TopNavbar></TopNavbar>
        <BottomNavbar></BottomNavbar>
    </nav>
  );
}
