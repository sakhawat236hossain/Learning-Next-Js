"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
const router =useRouter()
    const handleBTN=()=>{
        const password = prompt("enter your password")
        if(password=="1234"){
            console.log(router);
            router.push("/dashboard")
        }
    }
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center 
                    bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
                    text-white text-center px-4">
      
      <h2 className="text-3xl md:text-5xl font-bold mb-6">
        Welcome to Dev Story
      </h2>

      <p className="max-w-xl text-lg md:text-xl mb-8 opacity-90">
        Share your coding journey, experiences, and learn from other developers.
      </p>

      <button
      onClick={handleBTN}
        className="px-6 py-3 bg-white text-indigo-600 font-semibold 
                   rounded-full shadow-lg hover:scale-105 
                   hover:bg-gray-100 transition-all duration-300"
      >
        Share Story
      </button>
    </div>
  );
};

export default Banner;
