import React from "react";
import TabsSection from "./components/TabsSection";
import GallerySection from "./components/GallerySection";

export default function App() {
  return (
    <div className="flex w-full justify-center px-20 py-16 gap-10">
      {/* Left side empty (responsive) */}
      <div className="flex-1 hidden md:block"></div>
        
      {/* Right side widgets */}
      <div className="flex flex-col gap-10 w-full md:w-1/2">
        <TabsSection />

        {/* Horizontal bold line */}
        <div className="w-full h-1 bg-[#2b2e35] rounded shadow-sm shadow-black"></div>

        <GallerySection />
      </div>
    </div>
  );
}
