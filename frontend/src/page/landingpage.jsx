import React from 'react';
import { Mic, MicOff, VideoOff, PhoneOff, Camera, Volume2, Sparkles } from 'lucide-react';

// Placeholder images
const IMAGE_1 = "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3";
const IMAGE_2 = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Background Gradient Blob - Scaled for large screens */}
      <div className="absolute top-[-25%] left-[-20%] w-[700px] h-[700px] 2xl:w-[1000px] 2xl:h-[1000px] bg-purple-900/30 rounded-full blur-3xl pointer-events-none"></div>

      {/* Container to center content on wide screens */}
      <div className="max-w-[1440px] mx-auto relative h-full flex flex-col">
        
        {/* Navbar */}
        <nav className="flex justify-end items-center px-6 py-6 2xl:py-10 gap-8 relative z-20">
          <a href="#" className="text-sm 2xl:text-base font-medium hover:text-gray-300 transition">Join as Guest</a>
          <a href="#" className="text-sm 2xl:text-base font-medium hover:text-gray-300 transition">Register</a>
          <button className="bg-orange-500 px-6 py-2.5 2xl:px-8 2xl:py-3 rounded-md font-medium hover:bg-orange-600 transition shadow-md 2xl:text-lg">
            Login
          </button>
        </nav>

        {/* Main Content */}
        <main className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-12 2xl:px-0 py-8 lg:py-16 2xl:py-24 relative z-10 grow">
          
          {/* Left Text Section */}
          <div className="flex-1 max-w-xl 2xl:max-w-3xl text-center lg:text-left mb-20 lg:mb-0 ml-10 ">
            <h1 className="text-5xl md:text-7xl 2xl:text-8xl font-bold leading-tight mb-6 2xl:mb-10">
              <span className="text-orange-500">Connect</span> with your Loved Ones
            </h1>
            <p className="text-lg md:text-xl 2xl:text-2xl text-gray-300 mb-10 2xl:mb-14 font-light">
              Cover a distance by apna video call
            </p>
            <button className="bg-orange-500 px-8 pl-20 py-3.5 2xl:px-12 2xl:py-5 rounded-md font-bold text-lg 2xl:text-2xl hover:bg-orange-600 transition shadow-lg transform hover:-translate-y-1">
              Get Started
            </button>
          </div>

          {/* Right Phone Visuals */}
          <div className="flex-1 relative w-full max-w-[600px] 2xl:max-w-[800px] h-[600px] lg:h-[700px] 2xl:h-[850px] flex justify-center lg:justify-end scale-90 md:scale-100 origin-top">
            
            {/* Phone 1 (Left, Beanie Man) */}
            <div className="absolute z-20 top-20 2xl:top-24 left-4 lg:left-0 2xl:left-10 w-[280px] md:w-[320px] 2xl:w-[380px] h-[580px] md:h-[640px] 2xl:h-[760px] bg-black rounded-[3rem] border-4 border-gray-800 overflow-hidden shadow-2xl transform -rotate-6 transition-transform duration-500 hover:rotate-0 hover:scale-105 hover:z-30">
              <img src={IMAGE_1} alt="Video Call 1" className="w-full h-full object-cover" />
              
              {/* Call Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-black/40 flex flex-col justify-between p-6">
                <div className="flex justify-between items-start">
                  <div className="bg-black/40 backdrop-blur-md p-2 rounded-xl flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-500 rounded-full overflow-hidden">
                       <img src={IMAGE_1} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-sm font-medium">John Smith</span>
                  </div>
                  <span className="text-sm font-medium">9:41</span>
                </div>

                {/* Call Controls */}
                <div className="flex flex-col gap-4">
                  <div className="flex justify-around items-center bg-black/60 backdrop-blur-md p-4 rounded-3xl">
                    <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white"><Sparkles size={24} /><span className="text-[10px]">effects</span></button>
                    <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white"><MicOff size={24} /><span className="text-[10px]">mute</span></button>
                    <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white"><Camera size={24} /><span className="text-[10px]">flip</span></button>
                    <button className="flex flex-col items-center gap-1 bg-red-500 p-3 rounded-full text-white hover:bg-red-600 transition"><PhoneOff size={28} /><span className="text-[10px] hidden">end</span></button>
                  </div>
                  <div className="flex gap-4">
                    <button className="flex-1 flex items-center justify-center gap-2 bg-black/60 backdrop-blur-md p-3 rounded-2xl text-sm hover:bg-black/80 transition"><VideoOff size={20} /> Camera Off</button>
                    <button className="flex-1 flex items-center justify-center gap-2 bg-black/60 backdrop-blur-md p-3 rounded-2xl text-sm text-orange-500 hover:bg-black/80 transition"><Volume2 size={20} /> Speaker</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone 2 (Right, Bald Man) */}
            <div className="absolute z-10 top-0 right-4 lg:right-0 2xl:-right-10 w-[280px] md:w-[320px] 2xl:w-[380px] h-[580px] md:h-[640px] 2xl:h-[760px] bg-black rounded-[3rem] border-4 border-gray-800 overflow-hidden shadow-xl transform rotate-3 transition-transform duration-500 hover:rotate-0 hover:scale-105 hover:z-30">
              <img src={IMAGE_2} alt="Video Call 2" className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-black/40 flex flex-col justify-between p-6">
                <div className="flex justify-end"><span className="text-sm font-medium">9:41</span></div>

                <div className="flex flex-col gap-4">
                  <div className="flex justify-around items-center bg-black/60 backdrop-blur-md p-4 rounded-3xl px-8">
                    <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white"><Mic size={24} /><span className="text-[10px]">mute</span></button>
                    <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white"><Camera size={24} /><span className="text-[10px]">flip</span></button>
                    <button className="flex flex-col items-center gap-1 bg-red-500 p-3 rounded-full text-white hover:bg-red-600 transition"><PhoneOff size={28} /><span className="text-[10px] hidden">end</span></button>
                  </div>
                  <button className="flex items-center justify-center gap-2 bg-black/60 backdrop-blur-md p-3 rounded-2xl text-sm mx-auto w-2/3 hover:bg-black/80 transition"><Volume2 size={20} /> Speaker</button>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default LandingPage;