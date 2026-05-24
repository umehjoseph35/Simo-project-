import profile  from './assets/profile.jpg'

function Profile () {
  return (
     <div className=' w-3/6 mx-auto flex flex-col gap-2 p-8 bg-slate-100 dark:bg-slate-800 mt-10 rounded-lg sm:max-w-sm sm:flex-row sm:text-center sm:gap-6 sm:py-4'>
       <img className='mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0' src={ profile }/>
       <div class="space-y-2 text-center sm:text-left">
        <div class="space-y-0.5">
         <p class="text-lg font-semibold text-black dark:text-white">Erin Lindford</p>
         <p class="font-medium text-gray-400"  >Product Engineer</p>
      </div>
      <button class="px-4 py-1.5 border border-purple-600 text-purple-600 rounded-sm hover:border-transparent transition-all hover:bg-purple-600 hover:text-white active:bg-purple-700 active:text-white">
      Message
      </button>
       </div>
     </div>
    )
}
export default Profile