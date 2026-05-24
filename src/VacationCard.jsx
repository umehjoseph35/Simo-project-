export default function VacationCard ({img, imgAlt, eyebrow, title, pricing, url}) {
  return (
      <div className='max-w-screen-sm mx-auto px-4 py-2 shadow-lg'>
         <img  className='rounded-lg' src={img} alt={imgAlt}/>
         <div className='mt-3'>
           <div className='text-xs font-bold text-sky-500'>{eyebrow}</div>
           <div className='mt-1 font-bold text-gray-700'>
             <a href={url} className='hover:underline' >{title}</a>
           </div>
           <div className='mt-2 text-sm text-gray-600'>{pricing}</div>
         </div>
         
      </div>
    )
}