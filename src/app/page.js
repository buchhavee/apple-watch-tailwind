"use client";
import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductHero from "./components/ProductHero";
import BuyBtn from "./components/BuyBtn";

export default function Home() {
  const [selectedColor, setSelectedColor] = useState("navy");

  const getImagePath = (color) => {
    return `/${color}.png`;
  };

  return (
    <div className="items-top flex min-h-screen justify-center bg-linear-to-br from-[#b6ccda] to-[#a8bfce]">
      <div className="relative h-[900px] w-[1340px] overflow-hidden rounded-[15px] bg-linear-to-br from-[#b6ccda] to-[#a8bfce]">
        <div className="absolute top-5 left-[62px] w-full max-w-[1216px]">
          <Navbar />
        </div>

        <ProductHero
          selectedColor={selectedColor}
          imagePath={getImagePath(selectedColor)}
          setSelectedColor={setSelectedColor}
        />

        <div className="absolute top-[611px] left-[62px]">
          <BuyBtn />
        </div>

        <div className="absolute bottom-5 left-[62px] flex items-center gap-4">
          <button className="cursor-pointer p-1 text-2xl text-white transition-opacity duration-300 hover:opacity-70">
            ‹
          </button>
          <span className="min-w-[30px] text-center text-sm font-medium text-white">
            1
          </span>
          <button className="cursor-pointer p-1 text-2xl text-white transition-opacity duration-300 hover:opacity-70">
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
