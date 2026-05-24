import { useState } from 'react'

export default function Selector () {
  const rams = ['4 GB', '8 GB', '16 GB', '32 GB', '64 GB', '128 GB']
  const [select, setSelect] = useState('4 GB')
  return (
       <div className='max-w-sm mx-auto p-8 mt-5 bg-slate-800'>
         <div className='flex items-center justify-between'>
           <h3 className='font-bold text-gray-900 text-md dark:text-gray-300 '>RAM</h3>
           <a href='#' className='font-medium text-sm text-indigo-400'>See performance specs</a>
         </div>
         <div className='mt-4 grid grid-cols-3 gap-4 '>
           {rams.map((ram) => (
            <button key={ram} onClick={() =>
            setSelect(ram)} className={`text-white rounded-xl border px-4 py-3 text-sm font-medium transition ${select === ram ? "bg-indigo-600 border-indigo-500" : "bg-slate-800 border-slate-700 hover:bg-slate-700"} `}>
                 {ram}
               </button>
           ))}
         </div>
       </div>
    )
}