import { useState, useEffect } from 'react'
import confetti from "canvas-confetti";


export default function PopUp () {
  const [show, setShow] = useState('button')
 
 
    if (show === 'successful') {
    confetti({
      particleCount: 250,
      spread: 100,
      origin: { y: 0.6 },
    });
  }
  
  return (
     <div className='w-100 h-90 max-w-sm mx-auto flex items-center justify-center bg-slate-800 mt-5 px-6 py-3 rounded-2xl'>  
       {show === 'button' && (
       <button onClick={() => setShow('popup')} className='h-1/7  font-bold text-sm text-white bg-indigo-700 p-3 rounded-lg'> Check for update</button>
       )}
       
      {show === 'popup' && (
         <div className='w-80 bg-neutral-300 p-2  flex flex-col items-center justify-center rounded-xl dark:bg-slate-700/50 animate-scale'>
           <div className='w-12 h-12 flex items-center justify-center p-2 rounded-full bg-indigo-700/9 '>
            <a href="#" className="w-5 h-5 flex items-center justify-center p-2 rounded-full bg-indigo-600 text-gray-700 text-xs font-extrabold">
                i
            </a>
           </div>
           <h3 className='text-lg font-bold py-1 dark:text-white'>Update available</h3>
            <p className='text-sm font-medium text-gray-700 text-center px-2 mb-4 dark:text-gray-200 '>A new software update is available: v2.0.4. Click the button below to install it.
          </p>
        <button 
          onClick={() => setShow('successful')} 
          className='w-full h-10 text-md font-bold bg-indigo-600 text-white m-2 rounded-lg'>install
        </button>
     </div>
       )}
         
     {show === 'successful' && (
        <div class="flex flex-col items-center justify-center">
         <div class="relative flex items-center justify-center">

        <div class="absolute w-28 h-28 rounded-full bg-green-400 opacity-40 animate-ping"></div>

        <div class="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center animate-scale shadow-lg">

         <svg class="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="check-path"
            />
          </svg>
      </div>
     </div>
     <h2 className='text-lg font-bold text-white p-2 text-center'>Install successful 🎊</h2>
  </div>
       )}
 </div>
    )
}