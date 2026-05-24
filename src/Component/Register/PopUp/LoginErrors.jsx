export default function LoginErrors( {
  setShowPopUp
}) {
  return (
    <div className="w-full h-dvh bg-slate-900/50 absolute inset-0 flex items-center justify-center p-6">
      <div className="w-full max-w-[350px] mx-auto flex flex-col items-center text-center justify-center gap-3 bg-white rounded-lg shadow-md pt-2 animate-scale">
        <div className="flex flex-col gap-3 px-3 mt-4">
          <h1 className="text-2xl font-Fjalla">OOPS!!</h1>
          <p className="text-md text-gray-500 mb-3">
            This account name or password is incorrect
          </p>
        </div>
        <button onClick={() => setShowPopUp(false)} className="w-full flex items-center justify-center text-md text-orange-500 font-sans text-center border-t border-gray-300 py-3 ">OK</button>
      </div>
    </div>
  )
}