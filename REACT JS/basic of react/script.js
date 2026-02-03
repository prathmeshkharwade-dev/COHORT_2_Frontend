// gsap.to('#box',{
//     x:500,
//     duration:2,
//     delay:1
// })

// console.log(window.ReactDOM);


// let h1 = document.createElement('h1');

// h1.innerHTML = "hello from js";

// document.body.appendChild(h1);


// var h1 = React.createElement('h1',{id:'hero'},'Pratham')
// var h2 = React.createElement('h2',{class:'heroine'},'Hulk')

// var div = React.createElement('div',{id: 'parent'},[h1,h2])

// var root = ReactDOM.createRoot(document.querySelector('#container'))

// root.render(div)


// const h1 = ()=> { 
//     return React.createElement("h1",null,'Hello from h1')
// }

// import box from '../app.js'

// const root = ReactDOM.createRoot(document.querySelector('#container'))

// root.render(box())



import React from 'react';
import { ArrowUpRight, ArrowDown, Sparkles } from 'lucide-react';

const PortfolioHero = () => {
  return (
    <div className="min-h-screen bg-[#f0f0f0] text-gray-900 font-sans relative overflow-hidden selection:bg-gray-300">
      
      {/* --- Navigation --- */}
      <nav className="flex justify-between items-center px-8 py-6 md:px-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-full">
            <Sparkles size={16} fill="white" />
          </div>
        </div>

        {/* Menu Links - Hidden on mobile, visible on medium screens */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-black transition-colors">About Me</a>
          <a href="#" className="hover:text-black transition-colors">Portfolio</a>
          <a href="#" className="hover:text-black transition-colors">Services</a>
          <a href="#" className="hover:text-black transition-colors">Blog</a>
        </div>

        {/* CTA Button */}
        <a href="#" className="flex items-center gap-1 text-sm font-semibold border-b border-transparent hover:border-black transition-all">
          Book A Call <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* --- Main Content Grid --- */}
      <main className="grid grid-cols-1 lg:grid-cols-2 h-[calc(100vh-80px)] px-8 md:px-16 relative">
        
        {/* Left Column: Typography & Content */}
        <div className="flex flex-col justify-center relative z-10 pt-10 lg:pt-0">
          
          {/* Vertical Text (Product Designer) */}
          <div className="absolute left-[-2rem] top-1/4 hidden xl:flex items-center gap-4 -rotate-90 origin-center opacity-40 text-xs tracking-widest uppercase">
            <span>Product Designer</span>
            <div className="w-16 h-[1px] bg-black"></div>
          </div>

          {/* Stats Section */}
          <div className="flex gap-16 mb-16 pl-4 lg:pl-12">
            <div>
              <h3 className="text-3xl font-light">+200</h3>
              <p className="text-xs text-gray-500 mt-1">Project completed</p>
            </div>
            <div>
              <h3 className="text-3xl font-light">+50</h3>
              <p className="text-xs text-gray-500 mt-1">Startup raised</p>
            </div>
          </div>

          {/* Large Hero Text */}
          <div className="pl-4 lg:pl-12">
            <h1 className="text-[6rem] md:text-[8rem] lg:text-[10rem] leading-[0.85] font-light tracking-tight">
              Hello
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-700 font-light flex items-center gap-2">
              <span className="w-8 h-[1px] bg-black inline-block"></span>
              It's D.Nova a design wizard
            </p>
          </div>

          {/* Bottom Left Footer Elements */}
          <div className="absolute bottom-8 left-4 lg:left-16 flex flex-col gap-12">
            <span className="text-xs text-gray-400 -rotate-90 origin-bottom-left">2024</span>
            <div className="flex items-center gap-2 text-sm font-medium cursor-pointer group">
              Scroll down 
              <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="relative flex items-end justify-center lg:justify-end h-full">
            {/* NOTE: Ideally, use a transparent PNG of the person. 
                I am using a placeholder image and grayscale filter to match the vibe.
            */}
            <div className="relative w-full h-[50vh] lg:h-[85%] max-w-lg">
                <img 
                    src="https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?q=80&w=2830&auto=format&fit=crop" 
                    alt="Portrait" 
                    className="w-full h-full object-cover grayscale object-top mask-image-gradient"
                    style={{
                        maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
                    }}
                />
            </div>
        </div>

      </main>
    </div>
  );
};

export default PortfolioHero;