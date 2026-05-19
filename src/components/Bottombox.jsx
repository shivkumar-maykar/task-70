import React from 'react'

const Bottombox = () => {
  return (
    <div className='flex justify-between mx-10 py-10'>


      <div className='h-180 w-[40vw] '>
            <p className='text-[1rem] font-light'>USD bloom in Action</p>
            <h2 className='text-7xl font-normal pt-1 pb-6'>Use cases</h2>
            <p className='text-[1.2rem] font-light'>USD bloom offers a variety of use cases for<br></br>developers, businesses and treasures seeking<br></br> secure and profitable stablecoin integrations</p>
      </div>

      <div className='h-180 w-[40vw] px-10 py-10 rounded-4xl flex flex-col gap-5 bg-[url(https://t4.ftcdn.net/jpg/17/51/27/41/360_F_1751274164_xJWKTgdTmfT5dlbrOsrljsvmqCWVjhY9.jpg)] bg-cover bg-center'>
        <h3 className='text-6xl font-light '>Business</h3>
        <p className='text-[1.25rem] font-light'>Boost user engagement by offering USD bloom, a secure<br></br> fiat-backed stablecoin with high yields, allowing your<br></br> customers to earn effortlessly on your platform.</p>
        <h4 className='text-[1.2rem] font-light'>Learn more</h4>

      </div>


    </div>
  )
}

export default Bottombox
