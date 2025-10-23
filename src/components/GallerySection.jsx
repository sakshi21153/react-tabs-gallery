import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

const GallerySection = () => {
  const [images, setImages] = useState([]);
  const [startIndex, setStartIndex] = useState(0);

  // Load images from localStorage on mount
  useEffect(() => {
    const savedImages = JSON.parse(localStorage.getItem("galleryImages"));
    if (savedImages && savedImages.length > 0) {
      setImages(savedImages);
    } else {
      // default images
      setImages([
        "https://picsum.photos/300?1",
        "https://picsum.photos/300?2",
        "https://picsum.photos/300?3",
        "https://picsum.photos/300?4",
      ]);
    }
  }, []);

  // Save images to localStorage whenever images change
  useEffect(() => {
    localStorage.setItem("galleryImages", JSON.stringify(images));
  }, [images]);

  const handleAddImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newImage = URL.createObjectURL(file);
      setImages((prev) => [...prev, newImage]);
    }
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? images.length - 3 : prev - 1));
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 3 >= images.length ? 0 : prev + 1));
  };

  return (
    <div className="w-full max-w-2xl bg-[#2b2e35] backdrop-blur-lg rounded-2xl p-6 shadow-md shadow-black">

      {/* Top row: Add Image + Arrows */}
      <div className="flex justify-between items-center mb-5">
        <button className="text-md font-semibold text-white px-5 py-2 bg-gray-900 rounded-xl hover:bg-gray-900 shadow-md hover:shadow-lg transition">
          Gallery
        </button>

        <div className="flex items-center gap-2">

          {/* Add Image */}
          <label className="flex items-center gap-1 bg-gray-700 shadow-md shadow-black hover:bg-gray-600 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition shadow-md hover:shadow-lg">
            <Plus size={16} /> Add Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAddImage}
            />
          </label>

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="p-2 bg-gray-800 shadow-[0_10px_20px_0_black] hover:bg-gray-900 rounded-full transition"
          >
            <ArrowLeft size={18} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="p-2 bg-gray-800 shadow-[0_10px_20px_0_black] hover:bg-gray-900 rounded-full transition"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.slice(startIndex, startIndex + 3).map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`gallery-${idx}`}
            className="rounded-xl object-cover w-full h-32 shadow-md shadow-black/40 transform transition-transform duration-300 hover:scale-110"
          />
        ))}
      </div>
    </div>
  );
};

export default GallerySection;
