import React from 'react'

const Middlebox = () => {
  return (
    <div className='h-vh w-vw mx-10 my-30 flex flex-col '>


      <div className='flex justify-between'>
        <div className='flex flex-col items-start gap-5'>
            <h2 className='text-6xl'>What is USD Bloom?</h2>
            <button className='text-xl bg-blue-950 text-white px-8 py-2.5 rounded-3xl cursor-pointer active:scale-97 transition-all duration-200 ease-in-out'>Explore now</button>
        </div>
        <div className='px-10'>
            <p className='text-[1.85rem] font-light '>USD Bloom is a yield-bearing<br></br> stablecoin that helps your capital<br></br> grow while staying pegged to the<br></br>U.S. dollar.</p>
        </div>
      </div>

      <div className='my-25 flex justify-between'>
        <div className='h-90 w-185 px-8 py-8 rounded-4xl bg-[url(https://static.vecteezy.com/system/resources/thumbnails/038/817/972/small/ai-generated-minimalist-with-a-single-flower-symbolizing-a-mother-s-love-and-nurturing-presence-free-photo.jpeg)] bg-cover bg-center flex flex-col justify-between'>
            <h2 className='text-4xl'>Capital that grows</h2>
            <p className='text-xl font-normal'>Eam passive income as vour stablecoins<br></br> are deployed into high-performing DeFi<br></br> protocols.</p>
        </div>
        <div className='rounded-4xl bg-blue-950 h-90 w-90 px-8 py-8 text-white flex flex-col justify-between'>
            <h1 className='text-4xl font-light'>Always liquid,<br></br> always stable</h1>
            <p className='text-xl font-extralight'>Stay fully dollar-pegged with<br></br> instant access to your funds -<br></br> no lockups or delays.</p>
        </div>
        <div className='rounded-4xl bg-blue-950 h-90 w-90 px-8 py-8 text-white flex flex-col justify-between'>
            <h1 className='text-4xl font-light'>100%<br></br> hands-free</h1>
            <p className='text-xl font-extralight'>No need to manage strategies<br></br>manually. USD Bloom works<br></br> in the background for you.</p>
        </div>
      </div>

      <div>
        <p className='font-extralight'>Backed by the best companies<br></br>and visionary angels.</p>
      </div>


    </div>
  )
}

export default Middlebox
