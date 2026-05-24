import Contributors from './Contributors.jsx';
import NavLink from './NavLink.jsx'
import CardImg from './assets/VacationCardImg.jpg'
import VacationCard from './VacationCard.jsx'

function Utility () {
  const vacationCard = [
  {
     img: CardImg,
     imgAlt: 'VacationCard',
     eyebrow: 'Private Villa',
     title: 'Relaxing All-Inclusive Resort in Cancun',
     pricing:'$299 USD per night',
     url: '/VacationCard'
  }
]
  
  return (
     <div className='bg-slate-100 p-5'> 
        <div className='max-w-xs grid grid-cols-2 gap-3 mx-auto mt-5 bg-slate-700 p-5 text-center rounded-lg sm:grid-cols-3'>
            <span className='py-2 px-4 bg-blue-200 rounded-2xl '>01</span>
            <span className='py-2 px-4 bg-blue-200 rounded-2xl '>02</span>
            <span className='py-2 px-4 bg-blue-200 rounded-2xl '>03</span>
            <span className='py-2 px-4 bg-blue-200 rounded-2xl '>04</span>
            <span className='py-2 px-4 bg-blue-200 rounded-2xl '>05</span>
            <span className='py-2 px-4 bg-blue-200 rounded-2xl '>06</span>
        </div>
        
        <div className='max-w-xs mx-auto bg-white dark:bg-gray-800 px-6 py-8 rounded-lg ring shadow-xl ring-gray-900/5 mt-8'>
           <span className='inline-flex text-center justify-center p-2 rounded-md bg-indigo-500 shadow-lg'>
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15.232 5.232l3.536 3.536M9 11l6.232-6.232a2.5 2.5 0 013.536 3.536L12.536 14.536A2 2 0 0111.121 15H9v-2.121A2 2 0 019.464 11.536z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h7"
              />
            </svg>
           </span>
           <h3 className='text-gray-900 dark:text-white mt-5 text-base font-medium tracking-tight'>Writes upside-down
           </h3>
           <p className='text-gray-500 dark:text-gray-400 mt-2 text-sm'>The Zero Gravity Pen can be used to write in any orientation, including upside-down. It even works in outer space.</p>
        </div>
        
         <div className='max-w-xs mx-auto mt-6 p-4 flex flex-col align-middle justify-center '>
          <div className='flex text-center space-x-2 text-base'>
           <h4 className='font-semibold text-gray-900'>Contributors</h4>
            <span className='bg-white px-2 py-1  font-semibold text-xs text-slate-700 '>204</span>
          </div>
          <Contributors />
          <div className='mt-3 font-medium text-sm '>
            <a href='#' className='text-blue-500'>198 others</a>
          </div>
        </div>
        <NavLink />
       {vacationCard.map((item) => (
        <VacationCard 
          key={item.title}
          img={item.img}
          imgAlt={item.imgAlt}
          eyebrow={item.eyebrow}
          title={item.title}
          pricing={item.pricing}
          url={item.url}
        />
      ))}
     </div>
    )
}
export default Utility