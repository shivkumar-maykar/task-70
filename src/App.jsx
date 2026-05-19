import React from 'react'
import Navbar from './components/Navbar'
import Topbox from './components/Topbox'
import Middlebox from './components/Middlebox'
import Bottombox from './components/Bottombox'

const App = () => {
  return (
    <div className='bg-[#F6F6F6]'>
      <Navbar/>
      <Topbox/>
      <Middlebox/>
      <Bottombox/>


    </div>
  )
}

export default App
