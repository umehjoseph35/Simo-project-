export default function NavLink() {
  return (
       <nav className='flex justify-center space-x-4 mt-3'>
         <a href='/Home' className='font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900'>Home</a>
         <a href='/Home' className='font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900'>Team</a>
         <a href='/Home' className='font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900'>Projects</a>
         <a href='/Home' className='font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900'>Reports</a>
       </nav>
    )
}