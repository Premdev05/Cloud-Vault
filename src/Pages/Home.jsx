import React from 'react'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const Home = () => {
  const notify = () => toast("Wow so easy!");
  return (
    <div className='flex flex-col justify-start h-screen w-full mt-0'>
        <Navbar />
        <div className='h-full flex flex-col items-center justify-center'>
            <h1 className='text-gray-900 text-4xl '>Welcome to Cloud-Vault</h1>
            <Link to='/signup'><button className=' bg-indigo-400 text-white p-3 rounded-lg hover:bg-indigo-500'>Get Started</button></Link>
        </div>
    </div>
  )
}

export default Home