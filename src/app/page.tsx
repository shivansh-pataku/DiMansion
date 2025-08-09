import Image from "next/image";
import { Button } from "./components/moving-border";
export default function Home() {

return (
  <>

    <header className="w-full fixed top-0 left-0 z-50 bg-gray-700/100 shadow-md ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16  opacity-100 ">

        {/* Logo & Brand Name */}
        <a href="/" className="flex items-center space-x-2 opacity-100 ">
          <Image
            src="/logo.png"
            alt="Dimension logo"
            width={32}
            height={32}
            className="h-8 w-auto"
            priority
          />
<span className="text-xl font-Montserrat font-bold text-gray-800"> DiMansion </span>
        </a>

        {/* Navigation */}
<nav className="hidden md:flex justify-center space-x-8 items-center border-3 p-3 rounded-full bg-gray-500 -400/50 shadow-md  hover:bg-gray-900/100 transition-all duration-300 font-semibold w-120 "> 
          <a href="/about" className="text-gray-600 hover:text-white/55 transition">Products</a>
          <a href="/careers" className="relative text-gray-600 hover:text-white/55 transition">
            Research {/* <span className="ml-1 text-sm bg-red-500 text-white rounded-full px-2">2</span> */}
          </a>
          <a href="/blog" className="text-gray-600 hover:text-white/55 transition">Services</a>
          <a href="/blog?category=changelog" className="text-gray-600 hover:text-white/55 transition  left-10">About</a>
</nav>
          {/* <div className="border-l h-10 border-gray-300 mx-2"></div> */}
          <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
            Meet Tutors
          </button>



        {/* Mobile Button */}

                {/* <button className="md:hidden bg-black text-white px-4 py-2 rounded">
                  Join waitlist
                </button> */}
      </div>
    </header>

<div className="relative w-max mx-auto mt-24 p-9 flex flex-col items-center space-y-6">
    
    



<button
  className="relative z-10 cursor-pointer bg-gradient-to-r from-blue-600 to-emerald-400
                  text-black hover:text-white text-4xl px-6 py-3  
                  font-mono
                  transition-all duration-800 
                  animate-bounce-ping h-100 w-100 
                  rounded-full
                  hover:from-black hover:to-gray-800"
>
Enter the Light
</button>

<p className="text-5xl font-Michroma font-bold text-white-800" >A little bit of light dispels a lot of darkness</p>         


{/* Animated frames */}
{[0, 1, 2].map((i) => (
  <div
    key={i}
    className=" absolute rounded-full opacity-60 animate-spin shadow-xl/100 shadow-white-900 h-100 w-100 top-09"
    style={{ animationDelay: `${i * 0.3}s` }}
  >
    
  </div>
))}


 </div>


<div className="flex flex-row items-center justify-center  mt-15">
      <Button
        borderRadius="0.8rem"
        className="bg-white bg-gradient-to-r from-neutral-700 to-emerald- 
        text-black dark:text-white border-b-blue-300 dark:border-slate-800
        hover:bg-neutral-100/5 dark:hover:bg-slate-500
        transition-all duration-300 
        hover:shadow-lg hover:shadow-blue-500/50
        cursor-pointer text-1xl
          "
      >
            Find a Tutor    
      </Button>
</div>


  </>

);


}
