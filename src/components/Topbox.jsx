import React from 'react'

const Topbox = () => {
  return (
    <div className='mx-10 h-[80vh] rounded-4xl bg-[url(https://t3.ftcdn.net/jpg/05/97/49/08/360_F_597490871_JhERmRVPR2o9dDBRKxYpvXbQzr5POTw1.jpg)] bg-cover bg-center'>

      <div className=' flex flex-col items-center py-25 gap-5'>
        <h2 className='text-7xl ' >Where Money Grows</h2>
        <p  className='text-[1.5rem] text-center font-light' >A programmable, utility-driven stable token<br></br> designed for native value accrual and seamless<br></br> integration into DeFi.</p>
        <button className='text-[1.15rem] text-white bg-blue-950 px-8 py-2.5 rounded-3xl cursor-pointer active:scale-97 transition-all duration-200 ease-in-out' >Try it now</button>
      </div>

    </div>
  )
}


export default Topbox
