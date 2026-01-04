"use client"

import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Link from "next/link";

const CARD_WIDTH = 20; // vw
const VISIBLE_CARDS = 4;

const Introduction = () => {
  const [index, setIndex] = useState(0);

  const cards = Array.from({ length: 7 }, (_, i) => ({
    id: i,
    title: "CPPI",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odit, nesciunt."
  }));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev >= cards.length - VISIBLE_CARDS ? 0 : prev + 1
        // (prev + 1) % cards.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="h-[100vh] w-full bg-[#155b15] pt-5 overflow-hidden">
      <Navbar />

      <h1 className="text-6xl text-white font-bold text-center mt-[10vh] mb-[10vh] leading-tight">
        Bangladesh Investment <br /> Ecosystem Indices
      </h1>

      <div className="w-full overflow-hidden">
        <div
          className="flex gap-[20px] transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${index * (CARD_WIDTH + 1.25)}vw)`
          }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-[#9eed9e] h-[30vh] w-[20vw] rounded-3xl flex flex-col justify-between p-[30px] shrink-0"
            >
              <h2 className="text-2xl text-center font-bold">
                {card.title}
              </h2>
              <p className="text-xl">{card.description}</p>
              <Link
                href="https://google.com"
                target="_blank"
                className="inline-block text-white text-center bg-[#155b15] px-4 py-2 rounded-2xl hover:text-green-500"
              >
                Click Me
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Introduction;
