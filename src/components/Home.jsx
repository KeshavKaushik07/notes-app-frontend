import React from 'react'

const Home = React.memo(() => {
  return (
    <>
    {/* no notes found div */}
       <div className='bg-base-300 h-full w-full flex flex-col justify-center items-center gap-4'>
          <img src="/noNotes.png" alt="" className='w-xs h-fit'/>
          <h1 className='font-bold text-xl mt-2'>No Notes Available !</h1>
          <button className='p-6 bg-gray-200 w-30 flex justify-center items-center rounded-full ml-6 cursor-pointer hover:bg-gray-300 border-4 border-amber-200 hover:tooltip transition' data-tip="Create Notes">
            <img src="/add.png" alt="" className='w-full h-full' /></button>
       </div>
    </>
  )
});

export default Home